import { FieldOption, OptionsUpdateProps } from '@/lib/fieldTypes';
import { useState } from 'react';

interface OptionsListEditorProps {
    fieldId: number
    fieldOptions: FieldOption[];
    addOption: () => void,
    deleteOption: (optionId: number, fieldId: number) => void,
    updateOption: (props: OptionsUpdateProps) => void
}

export default function OptionsListEditor({ fieldId, fieldOptions, addOption, deleteOption, updateOption }: OptionsListEditorProps) {
    const [isOpenArray, setIsOpenArray] = useState<Record<string, boolean>>({})

    const toggleOpen = (id: number) => {
        setIsOpenArray(prev => ({
            ...prev,
            [id]: !prev[id]
        }))
    }

    return (
        <div className='flex flex-col w-full gap-2 mx-4 my-3'>
            <p className='font-sans font-semibold text-black/75 text-sm'>Options</p>
            {fieldOptions.map((option) => {
                return (
                    <div key={option.id} className="flex flex-col gap-1 w-full border border-gray-300 rounded-sm p-2">
                        <div className='flex flex-row gap-2 justify-between '>
                            <button type="button" aria-expanded={isOpenArray[option.id] ?? false} onClick={() => toggleOpen(option.id)}
                                className=' flex flex-row gap-2 items-center cursor-pointer text-left'>
                                <p className='font-semibold font-mono'>{Number(option.order_index) + 1}</p>
                                <p className='font-sans font-semibold text-black/75 text-sm'>{option.label}</p>

                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"
                                    className={`ml-auto size-4 text-black/75 transition-transform duration-200 ${isOpenArray[option.id] ? 'rotate-180' : ''}`}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                </svg>

                            </button>
                            <button onClick={() => deleteOption(option.id, fieldId)}>
                                <p className='underline text-sm hover:text-red-700 cursor-pointer'>
                                    Delete
                                </p>
                            </button>
                        </div>
                        <div className={isOpenArray[option.id] ? '' : 'hidden'}>
                            <p className='font-sans my-1 text-sm'>Label</p>
                            <input className="font-sans text-sm text-gray-600 py-2 w-full px-2 border rounded-xs border-stone-300 focus:outline-stone-500 bg-white"
                                placeholder='Enter a label...' maxLength={255} onChange={(e) => updateOption({ fieldId: fieldId, optionId: option.id, update: { label: e.target.value } })} value={option.label}></input>
                            <p className='font-sans mb-1 mt-2 text-sm'>Name</p>
                            <input className="font-sans text-sm text-gray-600 py-2 w-full px-2 border rounded-xs border-stone-300 focus:outline-stone-500 bg-white"
                                placeholder='Enter a name...' maxLength={50} onChange={(e) => updateOption({ fieldId: fieldId, optionId: option.id, update: { label: e.target.value } })} value={option.label}></input>
                        </div>
                    </div>
                )
            })}

            <button onClick={addOption} className="cursor-pointer w-full flex justify-center border rounded-xs border-stone-300 py-2 bg-[#dddbdb] hover:bg-[#d1cfcf] active:scale-101">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
            </button>
        </div>
    )
}
