import { useRef, useState } from 'react';

// ----------------------------------------------------------------------

// Simplified types since react-joyride is not installed
interface WalktourStep {
  target: string;
  content: React.ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  disableBeacon?: boolean;
  [key: string]: unknown;
}

interface UseWalktourProps {
  steps: WalktourStep[];
  defaultRun?: boolean;
  showProgress?: boolean;
}

interface WalktourCallbackData {
  status: 'finished' | 'skipped' | 'paused' | 'running' | 'ready' | 'waiting';
  index: number;
  lifecycle: string;
}

interface WalktourHelpers {
  go: (index: number) => void;
  [key: string]: unknown;
}

interface UseWalktourReturn {
  steps: WalktourStep[];
  run: boolean;
  setRun: (run: boolean) => void;
  onCallback: (data: WalktourCallbackData) => void;
  setHelpers: (helpers: WalktourHelpers) => void;
}

// Mock constants for react-joyride
const STATUS = {
  FINISHED: 'finished',
  SKIPPED: 'skipped',
} as const;

const LIFECYCLE = {
  TOOLTIP: 'tooltip',
} as const;

export function useWalktour(props: UseWalktourProps): UseWalktourReturn {
  const helpers = useRef<WalktourHelpers | undefined>(undefined);

  const [run, setRun] = useState(!!props?.defaultRun);

  const [currentIndex, setCurrentIndex] = useState(0);

  const setHelpers = (storeHelpers: WalktourHelpers) => {
    helpers.current = storeHelpers;
  };

  const onCallback = (data: WalktourCallbackData) => {
    const { status, index, lifecycle } = data;

    if (lifecycle === LIFECYCLE.TOOLTIP) {
      setCurrentIndex(index + 1);
    }

    if (status === STATUS.FINISHED || status === STATUS.SKIPPED) {
      setRun(false);
      setCurrentIndex(0);
    }
  };

  const steps: WalktourStep[] = props.steps.map((step) => ({
    ...step,
    content: (
      <>
        {step.content}
        {props.showProgress && (
          <div style={{ padding: '8px 0' }}>
            Progress: {currentIndex}/{props.steps.length}
          </div>
        )}
      </>
    ),
  }));

  return {
    steps,
    run,
    setRun,
    onCallback,
    setHelpers,
  };
}
