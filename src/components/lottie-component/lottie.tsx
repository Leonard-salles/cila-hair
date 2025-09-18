import type { HTMLAttributes } from 'react';
import Lottie from 'react-lottie';

interface LottieComponentProps{
    className: string
    animation: any
}

export const LottieComponent = ({ className, animation }: LottieComponentProps) => {

    const defaultOptions = {
        loop: true,
        autoplay: true,
        animationData: animation,
        rendererSettings: {
            preserveAspectRatio: "xMidYMid slice"
        }
    };

    return (
        <div
            className={className}
        >
            <Lottie
                options={defaultOptions}
                height="100%"
                width="100%"
            />
        </div>
    )
}
