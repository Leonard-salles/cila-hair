import { Dialog, DialogClose, DialogContent, DialogTrigger } from '@radix-ui/react-dialog'
import type React from 'react'
import { ButtonIcon } from '../button-icon/button-icon'
import { DialogFooter } from '../ui/dialog'

interface ModalIbterface {
    buttonOpen: React.ReactNode
    form: React.ReactNode
    onOpenChange?: (open: boolean) => void
    open?: boolean;
}

export const Modal = ({ buttonOpen, form, onOpenChange, open }: ModalIbterface) => {
    return (
        <Dialog open={open}  onOpenChange={onOpenChange}>
            <DialogTrigger asChild>
                {buttonOpen}
            </DialogTrigger>
                <DialogContent
                    className="z-9999 fixed left-[50%] top-[50%] grid w-full max-w-lg 
                translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background 
                p-6 shadow-lg duration-200 data-[state=open]:animate-in 
                data-[state=closed]:animate-out data-[state=closed]:fade-out-0 
                data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 
                data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2
                data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 
                data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg md:w-full">
                    {form}
                    <DialogFooter className='w-[200px]'>
                        <DialogClose asChild>
                            <ButtonIcon text="Cancelar" />
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
        </Dialog>
    )
}
