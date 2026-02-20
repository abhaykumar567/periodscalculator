import DOMPurify from 'isomorphic-dompurify';

export function AdSlot({ slot }: { slot?: any }) {
  if (!slot?.enabled) return null;
  if (slot.providerType === 'image_link') {
    const cfg = slot.configJson || {};
    if (!cfg.imageUrl) return <div className='card p-2 text-center text-sm'>Demo ad placement</div>;
    return <a href={cfg.targetUrl || '#'}><img src={cfg.imageUrl} alt='Advertisement' className='w-full rounded-xl' /></a>;
  }
  if (slot.providerType === 'custom_html') {
    const safe = DOMPurify.sanitize(slot.configJson?.html || '<div class="p-2">Demo Ad</div>');
    return <div dangerouslySetInnerHTML={{ __html: safe }} />;
  }
  return <div className='card p-2 text-center text-sm'>AdSense slot placeholder</div>;
}
