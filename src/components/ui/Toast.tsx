import { Toaster } from 'sileo'

export function AppToaster() {
  return (
    <Toaster
      offset={20}
      position="top-center"
      theme="dark"
      options={{
        duration: 3000,
        fill: '#262626',
        roundness: 16,
        styles: {
          badge: '!bg-kii-400/20 !text-kii-400',
          title: '!font-sans !normal-case !text-white',
        },
      }}
    />
  )
}
