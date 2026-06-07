'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Upload, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { useFirebase } from '@/lib/firebase/FirebaseProvider';
import { ref, uploadBytes } from 'firebase/storage';
import { storage } from '@/lib/firebase/config';

export default function PaymentUploadPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { user, loading } = useFirebase();
  const [file, setFile] = useState<File | null>(null);
  const [notes, setNotes] = useState('');
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
      if (!validTypes.includes(selectedFile.type)) {
        setError('Please upload a JPG, PNG, or PDF file');
        return;
      }
      if (selectedFile.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }
      setFile(selectedFile);
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      setError('Please select a file');
      return;
    }

    if (!user) {
      router.push('/login');
      return;
    }

    try {
      setUploading(true);
      setError('');

      // Upload to Firebase Storage
      const storageRef = ref(
        storage,
        `receipts/${user.uid}/${params.id}/${Date.now()}-${file.name}`
      );
      await uploadBytes(storageRef, file);

      // Here you would also save receipt metadata to Firestore
      // For now, we'll just show success
      setSuccess(true);
      setTimeout(() => {
        router.push(`/order/${params.id}`);
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to upload receipt');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-cyan-primary text-2xl font-orbitron">
          Loading...
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-cyan-primary hover:text-blue-neon transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          Back to Order
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card-glow p-8"
        >
          <h1 className="heading-futuristic text-3xl md:text-4xl mb-2">
            Upload <span className="text-gradient">Payment Receipt</span>
          </h1>
          <p className="text-white-soft/70 mb-8">
            Order ID: <span className="text-cyan-primary">{params.id}</span>
          </p>

          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <CheckCircle className="text-green-400 mx-auto mb-4" size={48} />
              <h2 className="heading-futuristic text-2xl text-green-400 mb-2">
                Receipt Uploaded Successfully
              </h2>
              <p className="text-white-soft/70">
                Our team will verify your receipt and confirm the payment shortly.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error Message */}
              {error && (
                <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg flex items-start gap-3">
                  <AlertCircle className="text-red-400 mt-1 flex-shrink-0" size={20} />
                  <p className="text-red-200">{error}</p>
                </div>
              )}

              {/* File Upload Area */}
              <div>
                <label className="block text-white-soft/80 font-rajdhani mb-4">
                  Upload Receipt (JPG, PNG, or PDF)
                </label>
                <div className="border-2 border-dashed border-cyan-primary/30 rounded-lg p-8 text-center hover:border-cyan-primary/60 transition-colors cursor-pointer group"
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.currentTarget.classList.add('bg-cyan-primary/5');
                  }}
                  onDragLeave={(e) => {
                    e.currentTarget.classList.remove('bg-cyan-primary/5');
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.currentTarget.classList.remove('bg-cyan-primary/5');
                    const droppedFile = e.dataTransfer.files?.[0];
                    if (droppedFile) {
                      const input = document.getElementById('file-input') as HTMLInputElement;
                      const dataTransfer = new DataTransfer();
                      dataTransfer.items.add(droppedFile);
                      input.files = dataTransfer.files;
                      handleFileChange({ target: input } as React.ChangeEvent<HTMLInputElement>);
                    }
                  }}
                >
                  <Upload className="mx-auto text-cyan-primary group-hover:text-blue-neon transition-colors mb-3" size={32} />
                  <p className="text-white-soft/80 font-rajdhani mb-1">
                    Drag and drop your receipt here, or click to browse
                  </p>
                  <p className="text-white-soft/50 text-sm">
                    Max file size: 5MB
                  </p>
                  <input
                    id="file-input"
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".jpg,.jpeg,.png,.pdf"
                    required
                  />
                </div>

                {file && (
                  <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center gap-3">
                    <CheckCircle className="text-green-400" size={24} />
                    <div>
                      <p className="text-green-200 font-rajdhani">{file.name}</p>
                      <p className="text-green-200/70 text-sm">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => document.getElementById('file-input')?.click()}
                  className="w-full mt-4 btn-secondary"
                >
                  Choose File
                </button>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-white-soft/80 font-rajdhani mb-2">
                  Additional Notes (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g., 'Transferred from account XYZ' or any special notes..."
                  className="w-full px-4 py-3 bg-dark-navy/50 border border-cyan-primary/30 rounded-lg focus:border-cyan-primary focus:outline-none text-white-soft transition-colors h-24 resize-none"
                />
              </div>

              {/* Information Box */}
              <div className="bg-dark-navy/50 p-6 rounded-lg space-y-2">
                <p className="text-white-soft/80 font-rajdhani font-bold mb-2">
                  Before submitting, make sure:
                </p>
                <ul className="space-y-1 text-white-soft/70 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-primary mt-1">✓</span>
                    Receipt clearly shows the amount transferred
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-primary mt-1">✓</span>
                    Receipt shows the beneficiary account details
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-primary mt-1">✓</span>
                    Transaction date is visible
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-primary mt-1">✓</span>
                    Receipt file is clear and readable
                  </li>
                </ul>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!file || uploading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? 'Uploading...' : 'Submit Receipt'}
              </button>

              {/* Support */}
              <div className="text-center text-white-soft/70 text-sm">
                Having trouble? Contact us at{' '}
                <a href="mailto:support@intek.lk" className="text-cyan-primary hover:text-blue-neon">
                  support@intek.lk
                </a>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
