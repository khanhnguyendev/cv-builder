import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type MiniCVVariant = 'classic' | 'modern' | 'creative';

export interface MiniCVPreviewProps extends HTMLAttributes<HTMLDivElement> {
  variant?: MiniCVVariant;
  name?: string;
  role?: string;
  contact?: string;
  scale?: number;
  grayscale?: boolean;
}

const DEFAULT_NAME = 'Nguyễn Khánh Nguyên';
const DEFAULT_ROLE = 'Senior Software Engineer';
const DEFAULT_CONTACT = 'Hà Nội · ngokhanhnguyen97@gmail.com · +84 90 123 4567';

function ClassicBody({
  name,
  role,
  contact,
  weight,
  fontFamily,
}: {
  name: string;
  role: string;
  contact: string;
  weight: number;
  fontFamily: string;
}) {
  return (
    <>
      <div style={{ textAlign: 'left' }}>
        <div
          style={{
            fontFamily,
            fontSize: 19,
            fontWeight: weight,
            color: '#2B2921',
            letterSpacing: '-0.01em',
          }}
        >
          {name}
        </div>
        <div style={{ fontSize: 9.5, color: '#484537', marginTop: 4 }}>
          {role}
        </div>
        <div style={{ fontSize: 8, color: '#89846F', marginTop: 3 }}>
          {contact}
        </div>
      </div>
      <div style={{ height: 1, background: '#E4E1D8', margin: '12px 0' }} />
      <div
        style={{
          fontSize: 8,
          fontWeight: 700,
          letterSpacing: '0.1em',
          color: '#89846F',
          marginBottom: 6,
        }}
      >
        SUMMARY
      </div>
      <div style={{ height: 5, width: '96%', background: '#E4E1D8', borderRadius: 2, marginBottom: 4 }} />
      <div style={{ height: 5, width: '88%', background: '#E4E1D8', borderRadius: 2, marginBottom: 14 }} />
      <div
        style={{
          fontSize: 8,
          fontWeight: 700,
          letterSpacing: '0.1em',
          color: '#89846F',
          marginBottom: 6,
        }}
      >
        EXPERIENCE
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <div style={{ height: 6, width: '46%', background: '#D5D1C4', borderRadius: 2 }} />
        <div style={{ height: 6, width: '18%', background: '#E4E1D8', borderRadius: 2 }} />
      </div>
      <div style={{ height: 5, width: '92%', background: '#E4E1D8', borderRadius: 2, marginBottom: 4 }} />
      <div style={{ height: 5, width: '80%', background: '#E4E1D8', borderRadius: 2, marginBottom: 12 }} />
      <div
        style={{
          fontSize: 8,
          fontWeight: 700,
          letterSpacing: '0.1em',
          color: '#89846F',
          marginBottom: 6,
        }}
      >
        SKILLS
      </div>
      <div style={{ height: 5, width: '70%', background: '#E4E1D8', borderRadius: 2 }} />
    </>
  );
}

function CreativeBody({ name, role }: { name: string; role: string }) {
  return (
    <div style={{ display: 'flex', gap: 14 }}>
      <div style={{ width: '32%', flexShrink: 0 }}>
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 999,
            background: '#D5D1C4',
            marginBottom: 10,
          }}
        />
        <div style={{ height: 5, width: '80%', background: '#D5D1C4', borderRadius: 2, marginBottom: 5 }} />
        <div style={{ height: 5, width: '60%', background: '#E4E1D8', borderRadius: 2 }} />
      </div>
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontFamily: 'var(--font-display, "Fraunces", serif)',
            fontSize: 17,
            fontWeight: 600,
            color: '#2B2921',
          }}
        >
          {name}
        </div>
        <div style={{ fontSize: 9, color: '#484537', marginTop: 3 }}>{role}</div>
        <div style={{ height: 1, background: '#E4E1D8', margin: '10px 0' }} />
        <div style={{ height: 5, width: '40%', background: '#D5D1C4', borderRadius: 2, marginBottom: 6 }} />
        <div style={{ height: 5, width: '92%', background: '#E4E1D8', borderRadius: 2, marginBottom: 4 }} />
        <div style={{ height: 5, width: '84%', background: '#E4E1D8', borderRadius: 2 }} />
      </div>
    </div>
  );
}

export const MiniCVPreview = forwardRef<HTMLDivElement, MiniCVPreviewProps>(
  function MiniCVPreview(
    {
      variant = 'classic',
      name = DEFAULT_NAME,
      role = DEFAULT_ROLE,
      contact = DEFAULT_CONTACT,
      scale = 0.62,
      grayscale = true,
      className,
      ...rest
    },
    ref,
  ) {
    const inflatedWidth = `${100 / scale}%`;
    const body =
      variant === 'creative' ? (
        <CreativeBody name={name} role={role} />
      ) : (
        <ClassicBody
          name={name}
          role={role}
          contact={contact}
          weight={variant === 'modern' ? 700 : 600}
          fontFamily={
            variant === 'modern'
              ? 'var(--font-sans, "Inter", sans-serif)'
              : 'var(--font-display, "Fraunces", serif)'
          }
        />
      );

    return (
      <div
        ref={ref}
        className={cn('relative overflow-hidden bg-[#F3F1EA]', className)}
        {...rest}
      >
        <div
          className="absolute inset-0"
          style={{
            filter: grayscale ? 'grayscale(1)' : undefined,
            opacity: grayscale ? 0.92 : 1,
          }}
        >
          <div
            style={{
              background: '#fff',
              padding: '22px 24px',
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              width: inflatedWidth,
            }}
          >
            {body}
          </div>
        </div>
      </div>
    );
  },
);
