import { Button } from "../ui/button"

interface ButtonProps {
    text: string,
    link: string,
    icon?: any
}

export const ButtonIcon = ({ text, link, icon }: ButtonProps) => {
    return (
        <Button
            className="w-full max-w-90 h-12 rounded-none bg-[#FFD700] hover:max-w-95 hover:bg-[#FFD700"
        >
            <a
                href={link}
                className="w-full flex items-center justify-center gap-4 text-[#4B2E2B]
                text-lg font-semibold"
            >
                {text}
                {icon && icon}
            </a>
        </Button>
    )
}
