import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import {
  SiReact, SiNodedotjs, SiTypescript, SiJavascript,
  SiHtml5, SiCss, SiGit, SiTailwindcss, SiVite,
  SiNpm, SiGithub, SiDocker, SiLaravel, SiPostgresql,
  SiNextdotjs, SiFigma
} from 'react-icons/si'

type IconType = React.ComponentType<{ size?: number | string; style?: React.CSSProperties }>

type Item = {
  top?: string; bottom?: string; left?: string; right?: string
  color: string
  opacity: number
  yRange: number
  xRange: number
  rotRange: number
  duration: number
  delay: number
} & (
  | { kind: 'icon'; Icon: IconType; size: number }
  | { kind: 'text'; text: string; fontSize: number }
)

const ITEMS: Item[] = [
  /* ── Brand icons ── */
  { kind: 'icon', Icon: SiReact,       size: 32, top: '10%',  left: '5%',   color: '#61DAFB', opacity: 0.18, yRange: 14, xRange: 5, rotRange: 12, duration: 4.5, delay: 0    },
  { kind: 'icon', Icon: SiNodedotjs,   size: 30, top: '14%',  right: '8%',  color: '#339933', opacity: 0.14, yRange: 10, xRange: 6, rotRange:  8, duration: 5.0, delay: 0.4  },
  { kind: 'icon', Icon: SiTypescript,  size: 24, top: '30%',  right: '5%',  color: '#3178C6', opacity: 0.12, yRange: 16, xRange: 4, rotRange:  0, duration: 3.8, delay: 0.7  },
  { kind: 'icon', Icon: SiJavascript,  size: 24, top: '48%',  left: '4%',   color: '#F7DF1E', opacity: 0.15, yRange: 18, xRange: 5, rotRange: 10, duration: 4.2, delay: 1.3  },
  { kind: 'icon', Icon: SiHtml5,       size: 28, top: '38%',  left: '13%',  color: '#E34F26', opacity: 0.11, yRange: 20, xRange: 7, rotRange: 15, duration: 3.5, delay: 0.9  },
  { kind: 'icon', Icon: SiCss,         size: 28, top: '35%',  right: '14%', color: '#1572B6', opacity: 0.11, yRange: 12, xRange: 5, rotRange:  5, duration: 5.5, delay: 2.0  },
  { kind: 'icon', Icon: SiGit,         size: 26, top: '65%',  left: '7%',   color: '#F05032', opacity: 0.12, yRange: 14, xRange: 4, rotRange:  0, duration: 4.8, delay: 1.0  },
  { kind: 'icon', Icon: SiTailwindcss, size: 28, top: '60%',  right: '6%',  color: '#06B6D4', opacity: 0.13, yRange: 16, xRange: 5, rotRange:  8, duration: 4.0, delay: 1.1  },
  { kind: 'icon', Icon: SiVite,        size: 26, top: '75%',  right: '10%', color: '#646CFF', opacity: 0.12, yRange: 12, xRange: 4, rotRange:  0, duration: 5.2, delay: 0.6  },
  { kind: 'icon', Icon: SiGithub,      size: 24, top: '8%',   right: '24%', color: '#FFFFFF', opacity: 0.10, yRange: 10, xRange: 6, rotRange: 20, duration: 6.0, delay: 2.5  },
  { kind: 'icon', Icon: SiDocker,      size: 32, top: '82%',  left: '5%',   color: '#2496ED', opacity: 0.15, yRange: 12, xRange: 4, rotRange:  5, duration: 4.3, delay: 1.9  },
  { kind: 'icon', Icon: SiNpm,         size: 30, top: '85%',  right: '16%', color: '#CB3837', opacity: 0.12, yRange: 14, xRange: 5, rotRange: 10, duration: 3.9, delay: 1.6  },

  /* ── Extra Brand icons (Replacing text ones) ── */
  { kind: 'icon', Icon: SiLaravel,     size: 28, top: '25%',  left: '8%',   color: '#FF2D20', opacity: 0.15, yRange: 14, xRange: 4, rotRange: 5, duration: 4.2, delay: 0.5  },
  { kind: 'icon', Icon: SiPostgresql,  size: 32, top: '52%',  right: '8%',  color: '#4169E1', opacity: 0.12, yRange: 16, xRange: 5, rotRange: 3, duration: 5.0, delay: 1.7  },
  { kind: 'icon', Icon: SiNextdotjs,   size: 26, top: '18%',  left: '22%',  color: '#FFFFFF', opacity: 0.11, yRange: 12, xRange: 6, rotRange: 0, duration: 4.8, delay: 0.8  },
  { kind: 'icon', Icon: SiFigma,       size: 28, top: '72%',  left: '20%',  color: '#F24E1E', opacity: 0.14, yRange: 18, xRange: 5, rotRange: 8, duration: 3.6, delay: 1.4  },
  { kind: 'icon', Icon: SiCss,         size: 24, top: '56%',  right: '20%', color: '#1572B6', opacity: 0.11, yRange: 16, xRange: 5, rotRange: 5, duration: 4.1, delay: 0.6  },
  { kind: 'icon', Icon: SiReact,       size: 30, top: '45%',  left: '9%',   color: '#61DAFB', opacity: 0.10, yRange: 14, xRange: 4, rotRange: 8, duration: 5.3, delay: 1.5  },
  { kind: 'icon', Icon: SiJavascript,  size: 26, top: '92%',  right: '30%', color: '#F7DF1E', opacity: 0.12, yRange: 10, xRange: 5, rotRange: 0, duration: 4.4, delay: 2.8  },
  { kind: 'icon', Icon: SiTypescript,  size: 24, top: '22%',  left: '35%',  color: '#3178C6', opacity: 0.10, yRange: 14, xRange: 4, rotRange: 0, duration: 5.8, delay: 3.0  },
  { kind: 'icon', Icon: SiDocker,      size: 34, top: '68%',  right: '25%', color: '#2496ED', opacity: 0.13, yRange: 12, xRange: 3, rotRange: 6, duration: 5.0, delay: 2.4  },
]

export function FloatingIcons() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>('.fi-item')
    if (!els) return

    els.forEach((el) => {
      const opacity  = Number(el.dataset.opacity)  || 0.1
      const yRange   = Number(el.dataset.y)        || 12
      const xRange   = Number(el.dataset.x)        || 4
      const rotRange = Number(el.dataset.rot)      || 0
      const dur      = Number(el.dataset.dur)      || 4
      const delay    = Number(el.dataset.delay)    || 0

      /* entrance */
      gsap.to(el, {
        opacity,
        duration: 1.4,
        delay: 1.0 + delay * 0.35,
        ease: 'power2.out',
      })

      /* vertical float */
      gsap.to(el, {
        y: `+=${yRange}`,
        duration: dur,
        repeat: -1, yoyo: true,
        ease: 'sine.inOut',
        delay,
      })

      /* horizontal drift */
      gsap.to(el, {
        x: `+=${xRange}`,
        duration: dur * 1.4,
        repeat: -1, yoyo: true,
        ease: 'sine.inOut',
        delay: delay + 0.6,
      })

      /* subtle rotation */
      if (rotRange > 0) {
        gsap.to(el, {
          rotation: rotRange,
          duration: dur * 2.6,
          repeat: -1, yoyo: true,
          ease: 'sine.inOut',
          delay: delay + 1.0,
        })
      }
    })
  }, { scope: ref })

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 2 }}
    >
      {ITEMS.map((item, i) => {
        const pos: React.CSSProperties = {
          position: 'absolute',
          top:    item.top,
          bottom: item.bottom,
          left:   item.left,
          right:  item.right,
          opacity: 0,               /* start hidden; GSAP animates to target */
        }

        return (
          <div
            key={i}
            className="fi-item"
            style={pos}
            data-opacity={item.opacity}
            data-y={item.yRange}
            data-x={item.xRange}
            data-rot={item.rotRange}
            data-dur={item.duration}
            data-delay={item.delay}
          >
            {item.kind === 'icon' ? (
              <item.Icon
                size={item.size}
                style={{ color: item.color, display: 'block' }}
              />
            ) : (
              <span
                style={{
                  fontFamily: '"Fira Code", "Cascadia Code", "Courier New", monospace',
                  fontSize:   item.fontSize,
                  fontWeight: 600,
                  color:      item.color,
                  display:    'block',
                  lineHeight: 1,
                  letterSpacing: '0.05em',
                  userSelect: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {item.text}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
