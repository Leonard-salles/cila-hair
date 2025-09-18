import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@radix-ui/react-dialog'
import type React from 'react'
import { ButtonIcon } from '../button-icon/button-icon'
import { DialogFooter, DialogHeader } from '../ui/dialog'

interface ModalIbterface {
    form: React.ReactNode;
    title?: string;
    subTitle?: string;
    buttonOpen?: React.ReactNode;
    onOpenChange?: (open: boolean) => void;
    open?: boolean;
    closeModal?: any;
}

export const Modal = ({ buttonOpen, form, onOpenChange, open, closeModal, title, subTitle }: ModalIbterface) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            {buttonOpen &&
                <DialogTrigger asChild>
                    {buttonOpen}
                </DialogTrigger>
            }
            <DialogContent
                className="z-500 fixed left-[50%] top-[50%] grid w-[90%] max-w-2xl 
                translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background 
                p-6 shadow-lg duration-200 data-[state=open]:animate-in 
                data-[state=closed]:animate-out data-[state=closed]:fade-out-0 
                data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 
                data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2
                data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 
                data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg md:w-full">
                {title &&
                    <DialogHeader className='w-[85%] sm:w-full'>
                        <DialogTitle className='font-semibold text-left text-[#4B2E2B] text-xl sm:text-2xl xl:text-4xl'>{title}</DialogTitle>
                        {subTitle &&
                            <DialogDescription className='text-left text-[#4B2E2B] text-sm sm:text-md xl:text-lg'>
                                {subTitle}
                            </DialogDescription>
                        }
                    </DialogHeader>
                }
                {form}
                {closeModal &&
                    <DialogFooter className='w-[200px]'>
                        <DialogClose asChild>
                            <ButtonIcon className='w-[90%] hover:w-[90%]' onClick={closeModal} text="Cancelar" />
                        </DialogClose>
                    </DialogFooter>
                }
            </DialogContent>
        </Dialog>
    )
}
