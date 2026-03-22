import { SwatchBook } from 'lucide-react'
import React from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

function ElementSettingSection() {
  return (
    <div className='w-96 shadow p-4'>
      <h2 className='flex gap-2 items-center font-bold'><SwatchBook />Settings</h2>

      <label className='text-sm' > Font Size</label>


    </div>
  )
}

export default ElementSettingSection
