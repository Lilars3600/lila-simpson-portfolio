import Image from 'next/image'

export function ResumeLogoSection() {
  return (
    <div className="mx-auto flex w-full max-w-5xl justify-center px-5 pt-5 pb-[15px]">
      <div className="relative size-30 md:size-36 flex items-center justify-center">
        <Image
          src="/assets/aistudio/LRS_Demo_Logo_36f68bf7.png"
          alt="LRS Logo"
          width={120}
          height={120}
          className="h-full w-full object-contain"
        />
      </div>
    </div>
  )
}
