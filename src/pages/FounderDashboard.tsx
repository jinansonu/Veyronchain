import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useProducts, createProduct, updateProduct, deleteProduct, Product } from '../hooks/useFirebaseProducts';

const compressImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file provided'));
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result !== 'string') {
        reject(new Error('Failed to read file as data URL'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800; // compress limits
        const MAX_HEIGHT = 800;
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
        if (!ctx) {
          // If no canvas context, return original data URL
          resolve(result);
          return;
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        try {
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          resolve(dataUrl);
        } catch (canvasErr) {
          // If canvas compression fails, return original data URL
          resolve(result);
        }
      };

      img.onerror = () => {
        // If image fails to load, maybe it's not an image but we return the raw base64 anyway
        resolve(result);
      };

      img.src = result;
    };

    reader.onerror = () => {
      reject(new Error('FileReader failed: ' + (reader.error?.message || 'Unknown error')));
    };
  });
};

export default function FounderDashboard() {
  const { user, loading, isFounder, signIn, logout } = useAuth();
  const { products, loading: productsLoading } = useProducts();
  
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [newImageB64s, setNewImageB64s] = useState<string[]>([]);
  const [existingImageUrls, setExistingImageUrls] = useState<string[]>([]);
  const [uploadProgress, setUploadProgress] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string>('');

  if (loading) return <div className="min-h-screen bg-cream flex justify-center items-center"><div className="w-16 h-16 border-t-2 border-espresso rounded-full animate-spin"></div></div>;

  if (!user) {
    return (
      <div className="min-h-screen bg-cream pt-32 pb-24 px-10 flex flex-col items-center justify-center">
        <h1 className="font-headline-lg text-4xl uppercase text-espresso mb-8">Access Restricted</h1>
        <button onClick={signIn} className="px-8 py-4 bg-espresso text-ivory font-label-caps tracking-widest text-xs hover:bg-sage transition-colors">
          FOUNDER LOGIN
        </button>
      </div>
    );
  }

  if (!isFounder) {
    return (
      <div className="min-h-screen bg-cream pt-32 pb-24 px-10 flex flex-col items-center justify-center text-center">
        <h1 className="font-headline-lg text-4xl uppercase text-espresso mb-8">Access Denied</h1>
        <p className="font-body-md text-espresso/70 mb-8 max-w-md">Your account ({user.email}) does not have founder privileges.</p>
        <button onClick={logout} className="px-8 py-4 border border-espresso text-espresso font-label-caps tracking-widest text-xs hover:bg-espresso hover:text-ivory transition-colors">
          LOGOUT
        </button>
      </div>
    );
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const invalidFiles = files.filter((f: any) => f.size > 10 * 1024 * 1024); // 10MB validation
      if (invalidFiles.length > 0) {
        alert('One or more files exceed the 10MB maximum size limit.');
        return;
      }
      
      setFormLoading(true);
      setUploadStatus('Loading images...');
      try {
        const b64s: string[] = [];
        for (const file of files) {
          const str = await compressImage(file as unknown as File);
          b64s.push(str);
        }
        setNewImageB64s(b64s);
      } catch (err: any) {
         console.error('Error reading files', err);
         alert('Failed to read image files. Please try again.');
      } finally {
        setFormLoading(false);
        setUploadStatus('');
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setUploadProgress(true);
    setUploadStatus('Saving product details...');
    
    try {
      const finalImages = [...existingImageUrls, ...newImageB64s];

      const payload: any = {
        ...editingProduct,
        images: finalImages
      };

      if (editingProduct?.id) {
        await updateProduct(editingProduct.id, payload);
        console.log(`[Product Created/Updated] Product updated successfully.`);
      } else {
        await createProduct(payload as Omit<Product, 'id' | 'createdAt'>);
        console.log(`[Product Created/Updated] New product created successfully.`);
      }
      
      setUploadStatus('Finished!');
      setEditingProduct(null);
      setNewImageB64s([]);
      setExistingImageUrls([]);
      window.location.reload();
    } catch (err: any) {
      console.error(err);
      if (err.message && err.message.includes('permissions')) {
        alert('Failed to save product. Ensure you have the proper Firebase permissions.');
      } else if (!err.message?.includes('Cloudinary')) {
        alert('Failed to save product: ' + (err.message || JSON.stringify(err)));
      }
    } finally {
      setFormLoading(false);
      setUploadProgress(false);
      setUploadStatus('');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id);
      window.location.reload();
    }
  };

  const removeExistingImage = (idx: number) => {
    setExistingImageUrls(prev => prev.filter((_, i) => i !== idx));
  };

  const handleEdit = (prod: Product) => {
    setEditingProduct(prod);
    setExistingImageUrls(prod.images || []);
    setNewImageB64s([]);
  };

  const startNewProduct = () => {
    setEditingProduct({
      name: '',
      description: '',
      price: 0,
      gender: 'Men',
      category: 'Chains',
    });
    setExistingImageUrls([]);
    setNewImageB64s([]);
  };

  return (
    <div className="pt-32 pb-24 px-6 md:px-10 lg:px-20 bg-cream min-h-screen text-espresso">
      <div className="flex justify-between items-center mb-16 border-b border-divider pb-8">
        <div>
          <h1 className="font-headline-lg text-4xl uppercase">Founder Dashboard</h1>
          <p className="font-label-caps text-xs tracking-widest text-sage mt-2">{user.email}</p>
        </div>
        <button onClick={logout} className="font-label-caps text-xs tracking-widest hover:text-sage transition-colors underline underline-offset-4">LOGOUT</button>
      </div>

      {editingProduct ? (
        <div className="max-w-2xl bg-white p-10 shadow-sm mb-16 border border-divider">
          <h2 className="font-headline-md text-2xl uppercase mb-8">{editingProduct.id ? 'Edit Product' : 'New Product'}</h2>
          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="block font-label-caps text-[10px] tracking-widest mb-2 text-espresso/60">PRODUCT NAME</label>
              <input required type="text" className="w-full border-b border-espresso/30 pb-2 bg-transparent outline-none focus:border-espresso transition-colors font-body-md" value={editingProduct.name || ''} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} />
            </div>
            <div>
              <label className="block font-label-caps text-[10px] tracking-widest mb-2 text-espresso/60">DESCRIPTION</label>
              <textarea required rows={3} className="w-full border-b border-espresso/30 pb-2 bg-transparent outline-none focus:border-espresso transition-colors font-body-md" value={editingProduct.description || ''} onChange={e => setEditingProduct({...editingProduct, description: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <label className="block font-label-caps text-[10px] tracking-widest mb-2 text-espresso/60">PRICE ($)</label>
                <input required type="number" min="0" className="w-full border-b border-espresso/30 pb-2 bg-transparent outline-none focus:border-espresso transition-colors font-body-md" value={editingProduct.price || 0} onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})} />
              </div>
              <div>
                <label className="block font-label-caps text-[10px] tracking-widest mb-2 text-espresso/60">GENDER</label>
                <select className="w-full border-b border-espresso/30 pb-2 bg-transparent outline-none focus:border-espresso transition-colors font-body-md" value={editingProduct.gender || 'Men'} onChange={e => setEditingProduct({...editingProduct, gender: e.target.value})}>
                  <option>Men</option>
                  <option>Women</option>
                  <option>All</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block font-label-caps text-[10px] tracking-widest mb-2 text-espresso/60">CATEGORY</label>
              <select className="w-full border-b border-espresso/30 pb-2 bg-transparent outline-none focus:border-espresso transition-colors font-body-md" value={editingProduct.category || 'Chains'} onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}>
                <option>Chains</option>
                <option>Rings</option>
                <option>Bracelets</option>
                <option>Earrings</option>
                <option>Watches</option>
                <option>Teeth Clips</option>
              </select>
            </div>
            
            <div className="space-y-4">
              <label className="block font-label-caps text-[10px] tracking-widest mb-2 text-espresso/60">PRODUCT IMAGES</label>
              
              {/* Existing Images */}
              {existingImageUrls.length > 0 && (
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {existingImageUrls.map((url, idx) => (
                    <div key={idx} className="relative w-24 h-24 shrink-0 border border-divider">
                      <img src={url} alt="Product view" className="w-full h-full object-cover" />
                      <button type="button" onClick={() => removeExistingImage(idx)} className="absolute -top-2 -right-2 bg-espresso text-white w-6 h-6 rounded-full flex items-center justify-center text-xs hover:bg-red-500 transition-colors">×</button>
                    </div>
                  ))}
                </div>
              )}

              {/* Upload New Images */}
              <div className="border border-dashed border-espresso/30 p-6 text-center">
                <input type="file" multiple accept="image/*" onChange={handleFileChange} className="block w-full text-sm text-espresso file:mr-4 file:py-2 file:px-4 file:border-0 file:text-xs file:font-semibold file:bg-espresso file:text-white hover:file:bg-sage cursor-pointer transition-colors" />
                <p className="text-xs text-espresso/50 mt-4 leading-relaxed tracking-wider font-label-caps uppercase">{newImageB64s.length} file(s) selected.</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-8">
              <button disabled={formLoading} type="submit" className="flex-1 w-full bg-espresso text-ivory font-label-caps tracking-[0.2em] py-4 text-xs hover:bg-sage transition-colors disabled:opacity-50">
                {uploadProgress ? 'UPLOADING...' : formLoading ? 'SAVING...' : 'SAVE PRODUCT'}
              </button>
              {uploadStatus && (
                <div className="text-center font-label-caps text-[10px] tracking-widest text-espresso/70 animate-pulse">
                  {uploadStatus}
                </div>
              )}
              <button type="button" onClick={() => setEditingProduct(null)} className="flex-1 w-full border border-espresso bg-transparent text-espresso font-label-caps tracking-[0.2em] py-4 text-xs hover:bg-espresso/5 transition-colors">
                CANCEL
              </button>
            </div>
          </form>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center mb-10">
            <h2 className="font-headline-md text-2xl uppercase">Inventory ({products.length})</h2>
            <button onClick={startNewProduct} className="bg-espresso text-ivory font-label-caps tracking-widest px-6 py-3 text-[10px] hover:bg-sage transition-colors">
              + ADD PRODUCT
            </button>
          </div>

          {productsLoading ? (
            <div className="animate-pulse flex gap-4"><div className="w-16 h-16 bg-espresso/10"></div><div className="w-16 h-16 bg-espresso/10"></div></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-divider font-label-caps text-[10px] tracking-widest text-espresso/50">
                    <th className="py-4 font-normal">IMAGE</th>
                    <th className="py-4 font-normal">NAME</th>
                    <th className="py-4 font-normal">CATEGORY</th>
                    <th className="py-4 font-normal">PRICE</th>
                    <th className="py-4 font-normal text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="font-body-md text-sm">
                  {products.map(prod => (
                    <tr key={prod.id} className="border-b border-divider hover:bg-white/50 transition-colors">
                      <td className="py-4">
                        <img src={prod.images?.[0] || 'https://via.placeholder.com/1200x1500?text=VeyronChain'} alt="" className="w-12 h-12 object-cover object-center grayscale" />
                      </td>
                      <td className="py-4 font-medium uppercase">{prod.name}</td>
                      <td className="py-4">{prod.gender} • {prod.category}</td>
                      <td className="py-4">${prod.price.toLocaleString()}</td>
                      <td className="py-4 text-right">
                        <button onClick={() => handleEdit(prod)} className="font-label-caps text-[10px] tracking-widest text-espresso/70 hover:text-sage mr-6 transition-colors">EDIT</button>
                        <button onClick={() => handleDelete(prod.id)} className="font-label-caps text-[10px] tracking-widest text-red-500/70 hover:text-red-500 transition-colors">DELETE</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
