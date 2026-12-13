'use client';

import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useStudySpace } from '@/context/StudySpaceContext';
import { getShareRoomUrl } from '@/lib/assets';
import { 
  Upload, 
  Share2,
  Copy,
  Check,
  FileText, 
  X,
  Video,
  Square,
  Mic,
  MicOff,
  Download,
  AlertCircle,
  Database,
  Radio,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Users,
  Loader2,
  QrCode,
  RefreshCw,
  UserMinus,
  UserPlus,
  UserCheck,
  Send,
  Link2,
  Clock,
  Plus
} from 'lucide-react';
import { parseUploadedDocumentFile } from '@/services/OfficeParserService';
import { importDocumentFromUrl, UrlSharePermissionError } from '@/services/UrlDocumentService';

interface PendingDocument {
  file: File;
  title: string;
  description: string;
  pages: { title?: string; text: string; image?: string }[];
  fileSize: string;
  fileType: string;
}

export function BottomLeftKnowledge() {
  const { addUploadedDocument } = useStudySpace();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mounted, setMounted] = useState(false);
  const [pendingDoc, setPendingDoc] = useState<PendingDocument | null>(null);
  const [isParsingDoc, setIsParsingDoc] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isUrlModalOpen, setIsUrlModalOpen] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [urlTitleInput, setUrlTitleInput] = useState('');
  const [isFetchingUrl, setIsFetchingUrl] = useState(false);
  const [urlError, setUrlError] = useState<{ message: string; guideSteps?: string[] } | null>(null);

  // Lắng nghe sự kiện upload từ menu "⋯" hoặc các vị trí khác
  useEffect(() => {
    const handleTriggerUpload = () => {
      fileInputRef.current?.click();
    };

    window.addEventListener('vitudy:trigger-upload', handleTriggerUpload);
    window.addEventListener('greenlearn:trigger-upload', handleTriggerUpload);
    return () => {
      window.removeEventListener('vitudy:trigger-upload', handleTriggerUpload);
      window.removeEventListener('greenlearn:trigger-upload', handleTriggerUpload);
    };
  }, []);

  // Đóng modal upload / URL khi nhấn Esc
  useEffect(() => {
    if (!isConfirmModalOpen && !isUrlModalOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isConfirmModalOpen) {
          setIsConfirmModalOpen(false);
          setPendingDoc(null);
        }
        if (isUrlModalOpen) {
          setIsUrlModalOpen(false);
          setUrlError(null);
        }
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isConfirmModalOpen, isUrlModalOpen]);

  // ================= SCREEN & MIC RECORDING STATE =================
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [isSetupModalOpen, setIsSetupModalOpen] = useState(false);
  const [isFinishModalOpen, setIsFinishModalOpen] = useState(false);
  const [includeMic, setIncludeMic] = useState(true);
  const [recordedBlobUrl, setRecordedBlobUrl] = useState<string | null>(null);
  const [recordedBlobSize, setRecordedBlobSize] = useState<string>('');
  const [recordError, setRecordError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const activeStreamRef = useRef<MediaStream | null>(null);
  const activeMicStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const recordedBlobUrlRef = useRef<string | null>(null);

  const revokeRecordedBlob = () => {
    if (recordedBlobUrlRef.current) {
      URL.revokeObjectURL(recordedBlobUrlRef.current);
      recordedBlobUrlRef.current = null;
    }
    setRecordedBlobUrl(null);
  };

  // Clean up timer, media tracks & blob URL on unmount
  useEffect(() => {
    const handleOpenRecord = () => {
      setIsSetupModalOpen(true);
    };
    window.addEventListener('vitudy:open-record-modal', handleOpenRecord);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (recordedBlobUrlRef.current) {
        URL.revokeObjectURL(recordedBlobUrlRef.current);
        recordedBlobUrlRef.current = null;
      }
      window.removeEventListener('vitudy:open-record-modal', handleOpenRecord);
    };
  }, []);

  // Format seconds to mm:ss
  const formatRecordingTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainingSecs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const handleStartRecording = async () => {
    setRecordError(null);
    setIsSetupModalOpen(false);
    revokeRecordedBlob();

    try {
      // 1. Capture screen with display audio if available
      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: { displaySurface: 'browser' },
        audio: true
      });

      let combinedStream = displayStream;

      // 2. Mix microphone audio if requested
      if (includeMic) {
        try {
          const micStream = await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: true,
              noiseSuppression: true
            }
          });
          activeMicStreamRef.current = micStream;

          const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
          if (AudioContextClass) {
            const audioCtx = new AudioContextClass();
            audioCtxRef.current = audioCtx;
            const dest = audioCtx.createMediaStreamDestination();

            if (displayStream.getAudioTracks().length > 0) {
              audioCtx.createMediaStreamSource(displayStream).connect(dest);
            }
            if (micStream.getAudioTracks().length > 0) {
              audioCtx.createMediaStreamSource(micStream).connect(dest);
            }

            combinedStream = new MediaStream([
              ...displayStream.getVideoTracks(),
              ...dest.stream.getAudioTracks()
            ]);
          }
        } catch (micErr) {
          console.warn('Không thể truy cập microphone, tiếp tục ghi màn hình:', micErr);
        }
      }

      activeStreamRef.current = displayStream;
      chunksRef.current = [];

      // Determine supported mime type
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
        ? 'video/webm;codecs=vp9,opus'
        : MediaRecorder.isTypeSupported('video/webm')
        ? 'video/webm'
        : '';

      const recorder = mimeType ? new MediaRecorder(combinedStream, { mimeType }) : new MediaRecorder(combinedStream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        chunksRef.current = [];
        if (recordedBlobUrlRef.current) {
          URL.revokeObjectURL(recordedBlobUrlRef.current);
        }
        const url = URL.createObjectURL(blob);
        recordedBlobUrlRef.current = url;
        setRecordedBlobUrl(url);
        const sizeMb = (blob.size / (1024 * 1024)).toFixed(1);
        setRecordedBlobSize(blob.size > 1024 * 1024 ? `${sizeMb} MB` : `${Math.round(blob.size / 1024)} KB`);
        setIsFinishModalOpen(true);
        setIsRecording(false);
        if (timerRef.current) clearInterval(timerRef.current);
      };

      // Native stop share button listener
      displayStream.getVideoTracks()[0].onended = () => {
        handleStopRecording();
      };

      recorder.start(1000); // 1s slice
      setIsRecording(true);
      setRecordingSeconds(0);

      timerRef.current = setInterval(() => {
        setRecordingSeconds(prev => prev + 1);
      }, 1000);

    } catch (err: any) {
      if (err.name !== 'NotAllowedError') {
        setRecordError(err.message || 'Không thể bắt đầu ghi hình.');
        setIsSetupModalOpen(true);
      }
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    // Stop all media tracks to turn off recording indicator
    if (activeStreamRef.current) {
      activeStreamRef.current.getTracks().forEach(t => t.stop());
      activeStreamRef.current = null;
    }
    if (activeMicStreamRef.current) {
      activeMicStreamRef.current.getTracks().forEach(t => t.stop());
      activeMicStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleDownloadVideo = () => {
    if (!recordedBlobUrl) return;
    const a = document.createElement('a');
    a.href = recordedBlobUrl;
    const dateStr = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
    a.download = `ViTudy_Video_${dateStr}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Handle native file input selection (Real PDF, Word, PowerPoint & document extraction)
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsParsingDoc(true);

    try {
      const parsed = await parseUploadedDocumentFile(file);

      setPendingDoc({
        file,
        title: parsed.title,
        description: '',
        pages: parsed.pages,
        fileSize: parsed.fileSize,
        fileType: parsed.fileType,
      });

      setIsConfirmModalOpen(true);
    } catch (err: any) {
      console.error('Lỗi nạp tệp:', err);
      alert(err.message || 'Không thể trích xuất nội dung tệp. Vui lòng thử lại với file PDF, Word (.docx) hoặc TXT.');
    } finally {
      setIsParsingDoc(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleConfirmUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingDoc) return;

    const pages = pendingDoc.pages.map(p => ({
      ...p,
      title: p.title || pendingDoc.title
    }));

    addUploadedDocument(pendingDoc.title, pages);
    setIsConfirmModalOpen(false);
    setPendingDoc(null);
  };

  const handleImportFromUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim() || isFetchingUrl) return;
    setIsFetchingUrl(true);
    setUrlError(null);

    try {
      const result = await importDocumentFromUrl(urlInput, urlTitleInput);
      const { parsed, title } = result;
      addUploadedDocument(title, parsed.pages);
      setIsUrlModalOpen(false);
      setUrlInput('');
      setUrlTitleInput('');
      setUrlError(null);
    } catch (err: any) {
      if (err instanceof UrlSharePermissionError) {
        setUrlError({ message: err.message, guideSteps: err.guideSteps });
      } else {
        setUrlError({
          message: err?.message || 'Không thể tải tài liệu từ đường liên kết này.',
        });
      }
    } finally {
      setIsFetchingUrl(false);
    }
  };

  return (
    <div className="relative flex items-center gap-2 pointer-events-auto select-none font-sans">
      {/* Hidden Native File Explorer Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.txt,.md,.epub,image/*"
        className="hidden"
        onChange={handleFileSelect}
      />

      {/* 1. Button: Tải lên tài liệu */}
      <button
        data-tour="upload-btn"
        disabled={isParsingDoc}
        onClick={() => fileInputRef.current?.click()}
        title={isParsingDoc ? "Đang trích xuất tài liệu..." : "Tải lên tài liệu (PDF, Word, Text, Ảnh...)"}
        className="flex w-8.5 h-8.5 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white hover:bg-orange-50/80 text-[#E0562D] shadow-sm border border-slate-300 hover:border-orange-300 items-center justify-center transition-all active:scale-95 cursor-pointer group disabled:opacity-75 disabled:cursor-wait"
      >
        {isParsingDoc ? (
          <Loader2 className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#E0562D] animate-spin" />
        ) : (
          <Upload className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#E0562D] stroke-[2.4] group-hover:scale-110 transition-transform" />
        )}
      </button>

      {/* 1b. Button: Nhập tài liệu từ URL (Google Docs, Sheets, Slides, Link trực tiếp) */}
      <button
        type="button"
        onClick={() => {
          setUrlError(null);
          setIsUrlModalOpen(true);
        }}
        title="Đưa tài liệu từ URL (Google Docs, Sheets, Slides...)"
        className="flex w-8.5 h-8.5 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white hover:bg-orange-50/80 text-slate-700 hover:text-[#E0562D] shadow-sm border border-slate-300 hover:border-orange-300 items-center justify-center transition-all active:scale-95 cursor-pointer group"
      >
        <Link2 className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2.2] group-hover:scale-110 transition-transform" />
      </button>

      {/* Parsing Document Indicator Toast */}
      {isParsingDoc && mounted && createPortal(
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[9999] bg-white text-slate-800 px-4 py-2.5 rounded-full shadow-xl border border-orange-200 flex items-center gap-2.5 font-sans text-xs font-semibold animate-pulse">
          <Loader2 className="w-4 h-4 text-[#E0562D] animate-spin flex-shrink-0" />
          <span>Đang xử lý và trích xuất nội dung tài liệu...</span>
        </div>,
        document.body
      )}

      {/* 2. Chỉ hiện khi đang ghi hình buổi học (Kích hoạt từ menu dấu + ở thanh công cụ trái) */}
      {isRecording && (
        <div className="flex items-center gap-2 bg-white/95 border border-red-300 rounded-xl px-3 py-1.5 shadow-lg backdrop-blur-md animate-fade-in">
          <div className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
          <span className="text-xs font-mono font-bold text-red-600 select-none">
            {formatRecordingTime(recordingSeconds)}
          </span>
          <button
            onClick={handleStopRecording}
            title="Dừng ghi hình"
            className="w-7 h-7 rounded-lg bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition-colors shadow-xs cursor-pointer ml-0.5 active:scale-95"
          >
            <Square className="w-3 h-3 fill-white stroke-none" />
          </button>
        </div>
      )}

      {/* MODAL 1: Cài đặt & Bắt đầu ghi hình */}
      {isSetupModalOpen && mounted && createPortal(
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[9990] flex items-center justify-center p-4">
          <div className="bg-white border border-slate-300 rounded-2xl w-full max-w-sm p-5 shadow-2xl relative text-slate-900 animate-fade-in font-sans">
            <button
              onClick={() => setIsSetupModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-900">
                <Video className="w-4 h-4 text-slate-900 stroke-[2.4]" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">Ghi hình buổi học</h3>
            </div>

            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              Ghi lại video màn hình học tập và tương tác trên bàn học để xem lại bài giảng hoặc tải về lưu trữ.
            </p>

            {recordError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-xl text-xs flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-600" />
                <span>{recordError}</span>
              </div>
            )}

            {/* Toggle Mic Option */}
            <div 
              onClick={() => setIncludeMic(!includeMic)}
              className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl cursor-pointer transition-colors mb-4"
            >
              <div className="flex items-center gap-2.5">
                {includeMic ? (
                  <Mic className="w-4 h-4 text-[#E0562D] stroke-[2.4]" />
                ) : (
                  <MicOff className="w-4 h-4 text-slate-400 stroke-[2.4]" />
                )}
                <div>
                  <div className="text-xs font-bold text-slate-900">Thu âm Micro</div>
                  <div className="text-[11px] text-slate-500">
                    {includeMic ? 'Đang bật ghi âm giọng nói' : 'Chỉ ghi hình, tắt micro'}
                  </div>
                </div>
              </div>

              <div className={`w-9 h-5 rounded-full p-0.5 transition-colors ${includeMic ? 'bg-[#E0562D]' : 'bg-slate-300'}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${includeMic ? 'translate-x-4' : 'translate-x-0'}`} />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsSetupModalOpen(false)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleStartRecording}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#E0562D] hover:bg-[#c9451e] text-white transition-all shadow-xs cursor-pointer active:scale-95 flex items-center gap-1.5"
              >
                <Video className="w-3.5 h-3.5 text-white stroke-[2.4]" />
                <span>Bắt đầu ghi hình</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* MODAL 2: Xem lại & Tải video đã ghi về máy */}
      {isFinishModalOpen && recordedBlobUrl && mounted && createPortal(
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[9990] flex items-center justify-center p-4">
          <div className="bg-white border border-slate-300 rounded-2xl w-full max-w-lg p-5 shadow-2xl relative text-slate-900 animate-fade-in font-sans">
            <button
              type="button"
              onClick={() => {
                setIsFinishModalOpen(false);
                revokeRecordedBlob();
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-slate-900 stroke-[2.4]" />
                <h3 className="text-sm font-bold text-slate-900">Bản ghi buổi học hoàn tất</h3>
              </div>
              <div className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-lg mr-6">
                {formatRecordingTime(recordingSeconds)} • {recordedBlobSize}
              </div>
            </div>

            {/* Video Preview */}
            <div className="bg-black rounded-xl overflow-hidden mb-4 border border-slate-200">
              <video 
                src={recordedBlobUrl} 
                controls 
                autoPlay 
                className="w-full max-h-72 object-contain"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-[11px] text-slate-500">
                Định dạng chuẩn WebM độ phân giải cao
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsFinishModalOpen(false);
                    revokeRecordedBlob();
                  }}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={handleDownloadVideo}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#E0562D] hover:bg-[#c9451e] text-white transition-all shadow-md cursor-pointer active:scale-95 flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4 text-white stroke-[2.4]" />
                  <span>Tải video về máy</span>
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* MODAL 3: Đặt tên và viết mô tả ngắn cho tệp vừa chọn */}
      {isConfirmModalOpen && pendingDoc && mounted && createPortal(
        <div
          data-overlay="true"
          onClick={() => {
            setIsConfirmModalOpen(false);
            setPendingDoc(null);
          }}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[9995] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-300 rounded-2xl w-full max-w-md p-6 shadow-2xl relative text-slate-900 animate-fade-in font-sans"
          >
            <button
              type="button"
              onClick={() => {
                setIsConfirmModalOpen(false);
                setPendingDoc(null);
              }}
              className="absolute top-2.5 right-2.5 w-11 h-11 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Đóng (Esc)"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-slate-800" />
              <h3 className="text-sm font-bold text-slate-900">Thêm tài liệu vào bàn học</h3>
            </div>

            {/* Selected File Info Pill */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 mb-4 text-xs flex items-center justify-between text-slate-600">
              <span className="font-medium truncate mr-2">{pendingDoc.file.name}</span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="bg-orange-50 text-[#E0562D] border border-orange-200 px-1.5 py-0.5 rounded font-bold text-[10px]">
                  {pendingDoc.pages.length} trang
                </span>
                <span className="font-mono text-[11px] text-slate-400">{pendingDoc.fileSize}</span>
              </div>
            </div>

            <form onSubmit={handleConfirmUpload} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">Tên tài liệu</label>
                <input
                  type="text"
                  required
                  value={pendingDoc.title}
                  onChange={(e) => setPendingDoc({ ...pendingDoc, title: e.target.value })}
                  placeholder="Nhập tên tài liệu hiển thị..."
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 outline-none focus:border-slate-800 transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  Mô tả ngắn <span className="text-slate-400 font-normal">(tùy chọn)</span>
                </label>
                <textarea
                  rows={3}
                  value={pendingDoc.description}
                  onChange={(e) => setPendingDoc({ ...pendingDoc, description: e.target.value })}
                  placeholder="Ghi chú tóm tắt nội dung tài liệu..."
                  className="w-full bg-white border border-slate-300 rounded-lg p-3 text-xs text-slate-900 outline-none focus:border-slate-800 transition-colors resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setIsConfirmModalOpen(false);
                    setPendingDoc(null);
                  }}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Huỷ
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-[#E0562D] hover:bg-[#c9451e] text-white transition-colors shadow-sm cursor-pointer"
                >
                  Đặt lên bàn học
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* MODAL 4: Nhập tài liệu từ URL (Google Docs, Sheets, Slides, Link trực tiếp) */}
      {isUrlModalOpen && mounted && createPortal(
        <div
          data-overlay="true"
          onClick={() => {
            setIsUrlModalOpen(false);
            setUrlError(null);
          }}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[9995] flex items-center justify-center p-4 font-sans"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-300 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative text-slate-900 animate-fade-in font-sans"
          >
            <button
              type="button"
              onClick={() => {
                setIsUrlModalOpen(false);
                setUrlError(null);
              }}
              className="absolute top-2.5 right-2.5 w-11 h-11 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Đóng (Esc)"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <Link2 className="w-5 h-5 text-[#E0562D]" />
              <h3 className="text-sm font-bold text-slate-900">Đưa tài liệu từ liên kết (URL)</h3>
            </div>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              Hỗ trợ Google Docs, Google Sheets (đa trang tính), Google Slides và liên kết trực tiếp (.pdf, .docx, .xlsx, .csv, .pptx). Tài liệu gốc cần được bật chia sẻ công khai để mọi người có thể xem và tải về.
            </p>

            <form onSubmit={handleImportFromUrl} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">Đường liên kết tài liệu</label>
                <input
                  type="url"
                  required
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://docs.google.com/document/d/... hoặc link tệp"
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#E0562D] transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  Tên hiển thị trên bàn học <span className="text-slate-400 font-normal">(tùy chọn)</span>
                </label>
                <input
                  type="text"
                  value={urlTitleInput}
                  onChange={(e) => setUrlTitleInput(e.target.value)}
                  placeholder="Tự động nhận diện từ tài liệu gốc"
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#E0562D] transition-colors"
                />
              </div>

              {urlError && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="font-medium leading-relaxed">{urlError.message}</p>
                  </div>
                  {urlError.guideSteps && urlError.guideSteps.length > 0 && (
                    <div className="pt-2 border-t border-amber-200/80">
                      <p className="font-bold text-[11px] text-amber-950 mb-1.5">Hướng dẫn cấp quyền:</p>
                      <ol className="list-decimal list-inside space-y-1 text-[11px] text-amber-800 leading-normal">
                        {urlError.guideSteps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setIsUrlModalOpen(false);
                    setUrlError(null);
                  }}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  disabled={isFetchingUrl}
                  className="px-4 py-1.5 rounded-lg text-xs font-bold bg-[#E0562D] hover:bg-[#c9451e] text-white transition-colors shadow-sm cursor-pointer disabled:opacity-60 flex items-center gap-1.5"
                >
                  {isFetchingUrl ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Đang trích xuất...</span>
                    </>
                  ) : (
                    <span>Đưa vào bàn học</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
