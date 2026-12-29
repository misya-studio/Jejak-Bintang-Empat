import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RotateCcw, ShieldAlert } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Terjadi kesalahan tidak terduga pada aplikasi.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0e1211] text-[#eceee9] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-lg border border-[#d64545]/45 bg-[#151b18] p-6 space-y-4">
            <div className="flex items-center gap-3 text-[#f29b9b]">
              <ShieldAlert className="w-6 h-6 shrink-0" />
              <h1 className="font-display text-xl font-bold text-[#f5f6f2]">
                Kendala Sinkronisasi Sistem
              </h1>
            </div>
            <p className="text-sm text-[#c3cbc4] leading-relaxed">
              Aplikasi mengalami gangguan saat memproses data permainan atau koneksi penyimpanan akun.
            </p>
            {this.state.errorMessage && (
              <div className="rounded bg-[#0e1211] border border-white/10 p-3 text-xs font-mono text-[#9ea8a0] break-all max-h-32 overflow-y-auto">
                {this.state.errorMessage}
              </div>
            )}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-md bg-[#c8a24b] text-[#0e1211] text-sm font-semibold hover:bg-[#d8b45e] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Muat Ulang Aplikasi
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
