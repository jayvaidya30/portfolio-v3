import { ImageResponse } from 'next/og';

export const alt = 'Signed, Jay. Jay Vaidya, software engineer.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const ink = 'M455 290C452 390 452 500 430 590 412 660 340 650 352 590 366 530 470 500 560 440 620 390 660 350 700 356 640 330 580 380 580 440 580 500 650 490 690 370 684 440 690 490 730 484 780 476 800 420 806 360 800 440 810 490 850 484 900 476 920 420 926 356 920 460 916 560 880 620 850 670 800 650 816 590 836 530 940 500 1040 420';

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '70px 80px 66px', background: '#2340c7', color: '#fff' }}>
      <svg width="530" height="340" viewBox="335 200 725 465" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
        <path d={ink} />
        <circle cx="457" cy="222" r="12" fill="#fff" stroke="none" />
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 34 }}><span>Jay Vaidya</span><span>Software engineer, Mumbai</span></div>
    </div>,
    size,
  );
}
