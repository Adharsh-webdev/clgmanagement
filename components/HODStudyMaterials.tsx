import React, { useState } from 'react';
import { 
  FileBox, 
  Upload, 
  Search, 
  Filter, 
  Folder, 
  FileText, 
  Download, 
  Trash2, 
  MoreVertical,
  Plus,
  Share2,
  X,
  FileUp,
  ChevronDown
} from 'lucide-react';

const initialMaterials = [
  { id: 1, name: 'DS_Lecture_Notes_Unit1.pdf', subject: 'Data Structures', size: '2.4 MB', type: 'PDF', date: 'Oct 20, 2023' },
  { id: 2, name: 'OS_Lab_Manual_v2.docx', subject: 'Operating Systems', size: '1.1 MB', type: 'DOCX', date: 'Oct 15, 2023' },
  { id: 3, name: 'WebTech_Final_Project_Brief.pdf', subject: 'Web Technologies', size: '0.8 MB', type: 'PDF', date: 'Oct 25, 2023' },
  { id: 4, name: 'Algorithm_Complexity_Analysis.pptx', subject: 'Algorithms', size: '5.6 MB', type: 'PPTX', date: 'Oct 12, 2023' },
];

const HODStudyMaterials: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [materials, setMaterials] = useState(initialMaterials);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newMaterial, setNewMaterial] = useState({
    name: '',
    subject: 'Data Structures',
    type: 'PDF',
    category: 'Lecture Notes'
  });

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    const material = {
      id: Date.now(),
      name: newMaterial.name || 'Untitled_Document.pdf',
      subject: newMaterial.subject,
      size: (Math.random() * 5 + 1).toFixed(1) + ' MB',
      type: newMaterial.type,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    setMaterials([material, ...materials]);
    setShowUploadModal(false);
    setNewMaterial({ name: '', subject: 'Data Structures', type: 'PDF', category: 'Lecture Notes' });
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Departmental Resources</h2>
          <p className="text-slate-500 font-medium">Manage and distribute academic materials to staff & students</p>
        </div>
        <button 
          onClick={() => setShowUploadModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95"
        >
          <Upload size={18} /> Upload New Resource
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {['All Files', 'Lecture Notes', 'Lab Manuals', 'Assignments'].map((cat, i) => (
          <button 
            key={cat}
            className={`p-6 rounded-[2rem] border transition-all flex flex-col items-start gap-4 ${i === 0 ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-600 border-slate-100 hover:border-blue-300 shadow-sm'}`}
          >
            <div className={`p-3 rounded-xl ${i === 0 ? 'bg-white/10' : 'bg-blue-50 text-blue-500'}`}>
              <Folder size={20} />
            </div>
            <div className="text-left">
              <p className="font-black text-sm">{cat}</p>
              <p className={`text-[10px] font-bold uppercase tracking-widest ${i === 0 ? 'text-slate-400' : 'text-slate-400'}`}>
                {i === 0 ? materials.length : i === 1 ? '45' : i === 2 ? '22' : '57'} Items
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/20 flex flex-col md:flex-row gap-6 items-center justify-between">
           <div className="relative w-full md:w-96">
             <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
             <input 
               type="text" 
               placeholder="Search by file name or subject..."
               className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/5 transition-all"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           <div className="flex gap-3">
             <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 shadow-sm">
                <Filter size={14} /> Subject: All
             </button>
             <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold hover:bg-blue-100 shadow-sm">
                <Plus size={14} /> Add Category
             </button>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400">
                <th className="px-8 py-4 font-black uppercase tracking-widest text-[10px]">File Name</th>
                <th className="px-8 py-4 font-black uppercase tracking-widest text-[10px]">Subject</th>
                <th className="px-8 py-4 font-black uppercase tracking-widest text-[10px]">Size</th>
                <th className="px-8 py-4 font-black uppercase tracking-widest text-[10px]">Upload Date</th>
                <th className="px-8 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {materials.filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase())).map((file) => (
                <tr key={file.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-50 text-blue-500 rounded-xl">
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{file.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">{file.type} File</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-wider">
                      {file.subject}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-slate-500 font-medium">{file.size}</td>
                  <td className="px-8 py-5 text-slate-500 font-medium">{file.date}</td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors" title="Download">
                          <Download size={18} />
                       </button>
                       <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors" title="Share">
                          <Share2 size={18} />
                       </button>
                       <button 
                        onClick={() => setMaterials(materials.filter(m => m.id !== file.id))}
                        className="p-2 text-slate-400 hover:text-red-600 transition-colors" title="Delete"
                       >
                          <Trash2 size={18} />
                       </button>
                       <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                          <MoreVertical size={18} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in" 
            onClick={() => setShowUploadModal(false)}
          ></div>
          <form 
            onSubmit={handleUpload}
            className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-slide-in-bottom"
          >
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-xl font-black text-slate-900">Upload Resource</h3>
                <p className="text-sm text-slate-500">Add materials to the central repository</p>
              </div>
              <button 
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="p-2 hover:bg-white rounded-full transition-colors shadow-sm"
              >
                <X size={20} className="text-slate-400" />
              </button>
            </div>

            <div className="p-8 space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Document Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="e.g. Algorithms_Chapter_1.pdf"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all"
                  value={newMaterial.name}
                  onChange={e => setNewMaterial({...newMaterial, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Subject</label>
                  <div className="relative">
                    <select 
                      className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all pr-10 cursor-pointer"
                      value={newMaterial.subject}
                      onChange={e => setNewMaterial({...newMaterial, subject: e.target.value})}
                    >
                      <option>Data Structures</option>
                      <option>Operating Systems</option>
                      <option>Web Technologies</option>
                      <option>Algorithms</option>
                      <option>Machine Learning</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">File Type</label>
                  <div className="relative">
                    <select 
                      className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all pr-10 cursor-pointer"
                      value={newMaterial.type}
                      onChange={e => setNewMaterial({...newMaterial, type: e.target.value})}
                    >
                      <option>PDF</option>
                      <option>DOCX</option>
                      <option>PPTX</option>
                      <option>ZIP</option>
                      <option>MP4</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Lecture Notes', 'Lab Manuals', 'Assignments', 'Past Papers'].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNewMaterial({...newMaterial, category: cat})}
                      className={`py-2.5 px-4 rounded-xl text-[11px] font-bold border transition-all ${newMaterial.category === cat ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-slate-50 text-slate-500 border-slate-100 hover:border-blue-200'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 p-8 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center gap-4 bg-slate-50/50 hover:bg-blue-50/30 hover:border-blue-300 transition-all cursor-pointer group">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                  <FileUp size={24} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-slate-900">Choose file or drag here</p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-black">Max file size: 50MB</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100">
              <button 
                type="submit"
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-slate-900/10 hover:bg-slate-800 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
              >
                <Upload size={20} /> Complete Upload
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default HODStudyMaterials;