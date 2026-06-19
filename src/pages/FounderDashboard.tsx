import React, { useState } from 'react';
import { motion } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function FounderDashboard() {
  const [activeTab, setActiveTab] = useState<'upload' | 'manage'>('upload');
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('chrono-vessel');
  const [material, setMaterial] = useState('18K Gold');
  const [newImageB64s, setNewImageB64s] = useState<string[]>([]);

  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 1200;
          const MAX_HEIGHT = 1200;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);

          // Use WebP for better compression, fallback to JPEG
          const dataUrl = canvas.toDataURL('image/webp', 0.85);
          resolve(dataUrl);
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files: File[] = Array.from(e.target.files);
      const invalidFiles = files.filter((f: File) => f.size > 10 * 1024 * 1024); // 10MB validation
      if (invalidFiles.length > 0) {
        alert('One or more files exceed the 10MB maximum size limit.');
        return;
      }
      
      setFormLoading(true);
      setUploadStatus('Processing images...');
      try {
        const b64s: string[] = [];
        for (const file of files) {
          const str = await compressImage(file);
          b64s.push(str);
        }
        setNewImageB64s(b64s);
      } catch (err: any) {
         console.error('Error reading files', err);
         alert('Failed to read image files. Please try again.');
      } finally {
        setFormLoading(false);
        setUploadStatus(null);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newImageB64s.length === 0) {
      alert("Please select at least one image.");
      return;
    }

    setFormLoading(true);
    setUploadStatus("Uploading product data...");

    try {
      const productData = {
        title,
        description,
        price: parseFloat(price),
        category,
        material,
        images: newImageB64s, // Storing base64 directly in document
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'products'), productData);
      
      setUploadStatus("Product successfully published.");
      // Reset form
      setTitle('');
      setDescription('');
      setPrice('');
      setNewImageB64s([]);

      setTimeout(() => setUploadStatus(null), 3000);

    } catch (err: any) {
      console.error("Error adding product: ", err);
      setUploadStatus(`Error: ${err.message}`);
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="pt-32 px-10 max-w-4xl mx-auto pb-24">
      <h1 className="font-display text-4xl mb-12">Founder Terminal</h1>

      <div className="flex gap-8 mb-12 border-b border-divider pb-4">
        <button
          onClick={() => setActiveTab('upload')}
          className={`font-label-caps tracking-[0.2em] text-xs transition-colors ${activeTab === 'upload' ? 'text-espresso' : 'text-espresso/40 hover:text-espresso/70'}`}
        >
          UPLOAD ASSET
        </button>
        <button
          onClick={() => setActiveTab('manage')}
          className={`font-label-caps tracking-[0.2em] text-xs transition-colors ${activeTab === 'manage' ? 'text-espresso' : 'text-espresso/40 hover:text-espresso/70'}`}
        >
          MANAGE REGISTRY
        </button>
      </div>

      {activeTab === 'upload' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="font-label-caps text-xs tracking-widest text-espresso/60">ASSET TITLE</label>
                <input
                  required
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full bg-transparent border-b border-espresso/20 py-2 focus:outline-none focus:border-espresso transition-colors font-body-md"
                />
              </div>
              <div className="space-y-2">
                <label className="font-label-caps text-xs tracking-widest text-espresso/60">VALUATION (USD)</label>
                <input
                  required
                  type="number"
                  value={price}
                  onChange={e => setPrice(e.target.value)}
                  className="w-full bg-transparent border-b border-espresso/20 py-2 focus:outline-none focus:border-espresso transition-colors font-body-md"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-label-caps text-xs tracking-widest text-espresso/60">PROVENANCE & DETAILS</label>
              <textarea
                required
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={4}
                className="w-full bg-transparent border border-espresso/20 p-4 focus:outline-none focus:border-espresso transition-colors font-body-md resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="font-label-caps text-xs tracking-widest text-espresso/60">COLLECTION</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full bg-transparent border-b border-espresso/20 py-2 focus:outline-none focus:border-espresso transition-colors font-body-md cursor-pointer"
                >
                  <option value="chrono-vessel">Chrono Vessel</option>
                  <option value="architectural-chain">Architectural Chain</option>
                  <option value="legacy-ring">Legacy Ring</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="font-label-caps text-xs tracking-widest text-espresso/60">PRIMARY MATERIAL</label>
                <input
                  required
                  type="text"
                  value={material}
                  onChange={e => setMaterial(e.target.value)}
                  className="w-full bg-transparent border-b border-espresso/20 py-2 focus:outline-none focus:border-espresso transition-colors font-body-md"
                />
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <label className="font-label-caps text-xs tracking-widest text-espresso/60">VISUAL ASSETS</label>
              <div className="border-2 border-dashed border-espresso/20 p-8 text-center hover:border-espresso/40 transition-colors cursor-pointer relative">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <span className="font-label-caps text-xs tracking-widest">SELECT OR DROP FILES</span>
              </div>
              {newImageB64s.length > 0 && (
                <div className="flex gap-4 overflow-x-auto py-4">
                  {newImageB64s.map((src, idx) => (
                    <img key={idx} src={src} className="h-24 w-24 object-cover border border-espresso/20" alt={`Preview ${idx}`} />
                  ))}
                </div>
              )}
            </div>

            <div className="pt-8 border-t border-divider flex items-center justify-between">
              <span className="font-label-caps text-xs tracking-widest text-espresso/60">
                {uploadStatus || (formLoading ? "PROCESSING..." : "READY TO PUBLISH")}
              </span>
              <button
                type="submit"
                disabled={formLoading}
                className="bg-espresso text-cream px-12 py-4 font-label-caps tracking-[0.2em] text-xs hover:bg-espresso/90 transition-colors disabled:opacity-50"
              >
                MINT TO REGISTRY
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {activeTab === 'manage' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 text-espresso/60">
          Registry management interface pending deployment.
        </motion.div>
      )}
    </div>
  );
}
