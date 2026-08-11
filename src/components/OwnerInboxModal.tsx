import React, { useState, useEffect } from "react";
import { X, Trash2, Mail, Download, RefreshCw, Calendar, Building, Sparkles, Inbox } from "lucide-react";
import { StoredMessage } from "../types";

interface OwnerInboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnreadChange: (count: number) => void;
}

export const OwnerInboxModal: React.FC<OwnerInboxModalProps> = ({
  isOpen,
  onClose,
  onUnreadChange
}) => {
  const [messages, setMessages] = useState<StoredMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMessages = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/contact/messages");
      const data = await res.json();
      if (res.ok && data.success) {
        setMessages(data.submissions || []);
        onUnreadChange(data.submissions?.filter((m: StoredMessage) => m.status === "new").length || 0);
      } else {
        setError("Failed to load messages from server");
      }
    } catch (err) {
      console.error(err);
      setError("Network error fetching messages");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchMessages();
    }
  }, [isOpen]);

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/contact/messages/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        const updated = messages.filter((m) => m.id !== id);
        setMessages(updated);
        onUnreadChange(updated.filter((m) => m.status === "new").length);
      }
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const exportCSV = () => {
    if (messages.length === 0) return;
    const headers = ["ID", "Full Name", "Email", "Business Name", "Service Needed", "Message", "Timestamp"];
    const rows = messages.map((m) => [
      m.id,
      `"${m.fullName.replace(/"/g, '""')}"`,
      `"${m.email.replace(/"/g, '""')}"`,
      `"${m.businessName.replace(/"/g, '""')}"`,
      `"${m.serviceNeeded.replace(/"/g, '""')}"`,
      `"${m.message.replace(/"/g, '""')}"`,
      `"${m.timestamp}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `portfolio_inbox_messages_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-100 max-h-[90vh] flex flex-col my-auto relative overflow-hidden">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
              <Inbox className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Portfolio Client Messages Inbox</h3>
              <p className="text-xs text-slate-300">
                Client inquiries submitted through your website contact form
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchMessages}
              disabled={isLoading}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
              title="Refresh messages"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
            </button>

            {messages.length > 0 && (
              <button
                onClick={exportCSV}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 max-h-[calc(90vh-140px)]">
          
          <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                <strong>Live Inbox Active:</strong> Total <strong>{messages.length}</strong> submitted messages stored on your server.
              </span>
            </div>
          </div>

          {isLoading && (
            <div className="text-center py-12 text-slate-500 text-sm">
              Loading messages from portfolio backend...
            </div>
          )}

          {error && (
            <div className="p-4 rounded-xl bg-red-50 text-red-700 text-xs font-semibold">
              {error}
            </div>
          )}

          {!isLoading && messages.length === 0 && (
            <div className="text-center py-16 text-slate-500 space-y-3">
              <Mail className="w-12 h-12 mx-auto text-slate-300" />
              <div className="text-base font-bold text-slate-700">No Messages Yet</div>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Test the contact form on your portfolio website to see new messages appear here automatically!
              </p>
            </div>
          )}

          {!isLoading &&
            messages.map((msg) => (
              <div
                key={msg.id}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-base font-bold text-slate-900">{msg.fullName}</span>
                    <span className="ml-2 text-xs text-blue-600 font-semibold bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                      {msg.serviceNeeded}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{new Date(msg.timestamp).toLocaleString()}</span>
                    </span>
                    <button
                      onClick={() => handleDelete(msg.id)}
                      className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 transition-colors cursor-pointer"
                      title="Delete message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <a href={`mailto:${msg.email}`} className="text-blue-600 font-medium hover:underline">
                      {msg.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Building className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-medium text-slate-800">{msg.businessName || "Not specified"}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 text-slate-800 text-xs leading-relaxed font-normal whitespace-pre-wrap border border-slate-100">
                  {msg.message}
                </div>
              </div>
            ))}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
          <span>This inbox stores real client form submissions.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Close Inbox
          </button>
        </div>

      </div>
    </div>
  );
};
