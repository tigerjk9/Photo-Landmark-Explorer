import React from 'react';

interface SpinnerProps {
    message: string;
    step?: number;
    totalSteps?: number;
}

const Spinner: React.FC<SpinnerProps> = ({ message, step, totalSteps }) => {
    const showSteps = !!step && !!totalSteps;
    return (
        <div
            className="absolute inset-0 bg-white/70 backdrop-blur-sm flex flex-col items-center justify-center z-10 rounded-lg p-4 text-center"
            role="status"
            aria-live="polite"
        >
            <svg className="animate-spin h-10 w-10 text-rose-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {showSteps && (
                <p className="mt-4 text-sm font-semibold text-rose-600">{totalSteps}단계 중 {step}단계</p>
            )}
            <p className={`${showSteps ? 'mt-1' : 'mt-4'} text-lg font-semibold text-stone-700`}>{message}</p>
            {showSteps && (
                <div className="mt-3 flex gap-2" aria-hidden="true">
                    {Array.from({ length: totalSteps! }, (_, i) => (
                        <span
                            key={i}
                            className={`h-2 w-10 rounded-full ${i < step! ? 'bg-rose-500' : 'bg-stone-300'}`}
                        />
                    ))}
                </div>
            )}
            {showSteps && step === totalSteps && (
                <p className="mt-3 text-xs text-stone-500">음성 해설을 만드는 데 시간이 조금 더 걸려요.</p>
            )}
        </div>
    );
};

export default Spinner;
