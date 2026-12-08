// Reject over-large Office containers before asking the renderers to inflate them.
export function checkOfficeArchive(buffer){
  if(buffer.byteLength<22 || buffer.byteLength>25*1024*1024)throw new Error('Unsupported archive size');
  const v=new DataView(buffer), u16=i=>v.getUint16(i,true), u32=i=>v.getUint32(i,true);
  let end=v.byteLength-22;
  while(end>=Math.max(0,v.byteLength-65557) && !(u32(end)===0x06054b50 && end+22+u16(end+20)===v.byteLength))end--;
  if(end<Math.max(0,v.byteLength-65557) || u16(end+4)!==0 || u16(end+6)!==0)throw new Error('Unsupported archive');
  const count=u16(end+10), size=u32(end+12), start=u32(end+16);
  if(!count || count!==u16(end+8) || count>3000 || start+size!==end)throw new Error('Unsupported archive directory');
  let at=start, total=0;
  for(let index=0;index<count;index++){
    if(at+46>end || u32(at)!==0x02014b50 || (u16(at+8)&1))throw new Error('Invalid archive entry');
    const length=u32(at+24);
    total+=length;
    if(length>40*1024*1024 || total>96*1024*1024)throw new Error('Archive expands beyond the preview limit');
    at+=46+u16(at+28)+u16(at+30)+u16(at+32);
  }
  if(at!==end)throw new Error('Invalid archive directory');
}
