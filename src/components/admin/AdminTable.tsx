'use client';

import Link from 'next/link';

interface Column {
  header: string;
  accessor: string;
}

interface AdminTableProps {
  title: string;
  columns: Column[];
  data: any[];
  editPath?: string;
  onDelete?: (id: string) => void;
}

export default function AdminTable({ title, columns, data, editPath, onDelete }: AdminTableProps) {
  return (
    <div className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden">
      
      {/* Table Header */}
      <div className="px-10 py-8 border-b border-gray-50 flex justify-between items-center bg-[#fafafa]">
        <h2 className="text-xl font-black uppercase tracking-widest italic text-black">
          {title} <span className="text-blue-600 ml-2">Records</span>
        </h2>
        {/* Fixed: Changed <span> to <div> to match the closing tag */}
        <div className="text-[10px] font-black bg-black text-white px-4 py-1 rounded-full uppercase tracking-tighter">
          {data.length} Total Units
        </div>
      </div>

      {/* Responsive Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-50">
              {columns.map((col) => (
                <th 
                  key={col.header} 
                  className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400"
                >
                  {col.header}
                </th>
              ))}
              <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.length > 0 ? (
              data.map((item, index) => (
                <tr 
                  key={item.id || index} 
                  className="hover:bg-blue-50/30 transition-colors group"
                >
                  {columns.map((col) => (
                    <td key={col.accessor} className="px-10 py-6">
                      <span className="text-sm font-bold text-gray-800 group-hover:text-black transition-colors uppercase tracking-tight">
                        {/* Improved Logic: Handles both Price and Date formatting */}
                        {col.accessor === 'price' 
                          ? `$${item[col.accessor]?.toLocaleString()}` 
                          : col.accessor === 'createdAt'
                          ? new Date(item[col.accessor]).toLocaleDateString()
                          : item[col.accessor]}
                      </span>
                    </td>
                  ))}
                  
                  {/* Action Buttons */}
                  <td className="px-10 py-6 text-right space-x-6">
                    {editPath && (
                      <Link 
                        href={`${editPath}/${item.id}`}
                        className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        Edit
                      </Link>
                    )}
                    {onDelete && (
                      <button 
                        onClick={() => onDelete(item.id)}
                        className="text-[10px] font-black uppercase tracking-widest text-red-400 hover:text-red-600 transition-colors"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td 
                  colSpan={columns.length + 1} 
                  className="px-10 py-24 text-center text-gray-300 font-black uppercase italic text-xl tracking-tighter"
                >
                  Database is currently empty
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}