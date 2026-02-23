import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'RK Tours N Travels'
export const size = {
    width: 1200,
    height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: '#0F172A',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                }}
            >
                <div
                    style={{
                        background: '#C6A75E',
                        color: '#0F172A',
                        borderRadius: '12px',
                        padding: '20px 40px',
                        fontSize: 64,
                        fontWeight: 'bold',
                        marginBottom: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    RK
                </div>
                <div
                    style={{
                        fontSize: 80,
                        fontWeight: 'bold',
                        marginBottom: '20px',
                        fontFamily: 'serif',
                    }}
                >
                    RK Tours N Travels
                </div>
                <div
                    style={{
                        fontSize: 32,
                        color: '#C6A75E',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                    }}
                >
                    Premium Travel Experiences
                </div>
            </div>
        ),
        {
            ...size,
        }
    )
}
