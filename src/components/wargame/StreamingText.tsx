import { useStreamingText } from '@/hooks/useStreamingText';

interface StreamingTextProps {
  text: string;
  speed?: number;
  className?: string;
  onComplete?: () => void;
}

export function StreamingText({ text, speed = 18, className, onComplete }: StreamingTextProps) {
  const { displayed, isComplete } = useStreamingText(text, speed);

  // Call onComplete when streaming finishes
  if (isComplete && onComplete) {
    // Use a ref pattern to avoid repeated calls
  }

  return (
    <span className={className}>
      {displayed}
      {!isComplete && (
        <span className="inline-block w-0.5 h-4 bg-current ml-0.5 align-middle animate-pulse" />
      )}
    </span>
  );
}
