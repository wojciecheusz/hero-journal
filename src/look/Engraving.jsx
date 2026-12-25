import { useEffect, useRef, useState } from 'react';
import Icon from '../shared/icons';
import { artUrl, pixelUrls, pixelDecor, sheetPos, SHEETS } from './art';

const layers = u => ({ '--pm': `url("${u[0]}")`, '--pk': `url("${u[1]}")`, '--pg': `url("${u[2]}")` });

const SPARKS = [[18, 0, 7.5], [34, 2.6, 9], [47, 5.1, 8], [61, 1.2, 10], [74, 3.9, 8.5], [86, 6.4, 9.5]];

/* Rycina: kreska w kolorze motywu (maska) + lekki ruch w pętli.
   Rusza się tylko `live`, gdy jest na ekranie i nikt nie pisze. */
export default function Engraving({ art, icon = 'diamond', live = false, variant, className = '', style }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!live || !art || !ref.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, [live, art]);

  if (!art) return (
    <div className={`ryc ryc-empty ${className}`} style={style}>
      <span className="ryc-hatch"/><Icon name={icon} color="currentColor" size="100%" className="ryc-icon"/>
    </div>
  );
  if (art.sheet) return <div className={`ryc ${art.plate ? 'ryc-plate' : ''} ${className}`} style={style}><div className="ryc-px sheet" style={{ ...layers(SHEETS), ...sheetPos(art.id) }}/></div>;
  const wide = variant === 'wide' && pixelDecor(`${art[variant]}-manuskrypt`);
  const px = wide ? [wide, wide, wide] : pixelUrls(art.id);
  const pixel = px && <div className={`ryc-px${art.shape === 'tall' ? ' whole' : ''}`} style={layers(px)}/>;
  const url = `url("${artUrl(art, variant)}")`;
  const mask = { WebkitMaskImage: url, maskImage: url };
  const moving = live && seen;
  return (
    <div ref={ref} className={`ryc ryc-${art.move}${px ? ' has-px' : ''}${moving ? ' ryc-live' : ''} ${className}`} style={style}>
      <div className="ryc-zoom">
        <div className="ryc-ink" style={mask}/>
        {live && <div className="ryc-sheen" style={mask}><i/></div>}
        {live && art.lights?.map(([x, y, w, h], i) => <i key={i} className="ryc-light" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, animationDelay: `${-i * 1.3}s` }}/>)}
      </div>
      {pixel}
      {live && art.move === 'sparks' && SPARKS.map(([x, d, t], i) => <i key={i} className="ryc-spark" style={{ left: `${x}%`, animationDelay: `${-d}s`, animationDuration: `${t}s` }}/>)}
    </div>
  );
}
