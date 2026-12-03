import type { ReactNode } from 'react'

import loginIllustration from '@/assets/logoSvg.svg'
import redWaves from '@/assets/redWavesSvg.svg'
import greenWaves from '@/assets/greenWavesSvg.svg'


type AuthLayoutProps = {
  children: ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white">
      <div
        className="relative z-10 mx-auto flex min-h-screen max-w-[1000px] flex-col items-center justify-start gap-16 px-6 py-20 pb-0 md:gap-8 md:justify-center lg:flex-row lg:justify-center lg:gap-40 lg:pb-20"
      >
        <div className='flex items-center justify-center'>
          <img
            src={loginIllustration}
            alt=""
            className="h-auto w-full max-w-[140px] shrink-0 pb-0 md:max-w-[160px] lg:max-w-[320px] lg:pb-20"
          />
        </div>

        {children}
      </div>

      <img
        src={greenWaves}
        alt=""
        className="absolute right-264 bottom-[60px] hidden h-[160px] object-cover lg:block"
      />
      <img
        src={redWaves}
        alt=""
        className="absolute right-12 bottom-[-210px] hidden w-full max-w-[1940px] object-cover lg:block"
      />
    </div>
  )
}
