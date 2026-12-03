import { AlertTriangle, RotateCcw } from "lucide-react";
import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ivory px-6">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="hero-glow hero-glow-champagne left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 opacity-80" />
          </div>
          <div className="glass-panel relative w-full max-w-[480px] rounded-[32px] p-8 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/25 bg-champagne/50 text-gold-deep">
              <AlertTriangle size={23} strokeWidth={1.5} />
            </span>
            <h1 className="mt-5 text-[25px] font-semibold tracking-[-0.03em] text-graphite">
              Что-то пошло не так
            </h1>
            <p className="mt-2 text-[12.5px] leading-6 text-graphite/50">
              Обновите страницу — витрина загрузится заново. Если ошибка
              повторится, напишите нам в мессенджер.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-graphite mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[12.5px] font-semibold"
            >
              <RotateCcw size={15} />
              Обновить страницу
            </button>
            {this.state.error?.message ? (
              <details className="mt-4 text-left">
                <summary className="cursor-pointer text-[9.5px] uppercase tracking-[0.14em] text-graphite/30">
                  Технические детали
                </summary>
                <pre className="mt-2 max-h-32 overflow-auto whitespace-pre-wrap rounded-xl bg-white/50 p-3 text-[10px] leading-4 text-graphite/45">
                  {this.state.error.message}
                </pre>
              </details>
            ) : null}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
