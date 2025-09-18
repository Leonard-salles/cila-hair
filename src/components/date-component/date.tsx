
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import { useState } from "react"
import { Input } from "../ui/input"
import { CalendarDays } from "lucide-react"

interface DateProps {
  dateValue: any
  changeDate: any
  hour: any;
  hourChange: any
}

export const DateComponent = ({ dateValue, changeDate, hour, hourChange }: DateProps) => {
  const [open, setOpen] = useState(false)

  const getToday = () => {
   const today = new Date()

   return today
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <h1 className="text-lg text-[#4B2E2B]">
        Selecione a data e horário
      </h1>
      <div className="flex gap-3 flex-wrap">
        <div className="">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                id="date-picker"
                className="min-w-32 justify-between font-normal text-[#4B2E2B] text-lg 
                p-2 h-12 bg-[#FFD700] hover:bg-[#f8e265] cursor-pointer rounded-none"
              >
                {dateValue ? dateValue : "Selecione a data"}
                <CalendarDays />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto overflow-hidden p-0 z-999 bg-white text-[#4B2E2B]" align="start">
              <Calendar
                mode="single"
                selected={dateValue}
                captionLayout="dropdown"
                onSelect={(date) => {
                  changeDate(date.toLocaleDateString())
                  setOpen(false)
                }}
                required
                showOutsideDays
                // hidden={{before: getToday()}}
                disabled={{before: getToday()}}
                classNames={{
                  day_disabled: "text-slate-500 opacity-100"
                }}
              />
            </PopoverContent>
          </Popover>
        </div>
        <div className="flex flex-col gap-3">
          <Input
            type="time"
            id="time-picker"
            required
            step="1"
            value={hour}
            onChange={e => hourChange(e.target.value)}
            className="w-full bg-background appearance-none h-12 [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
          />
        </div>
      </div>
    </div>
  )
}