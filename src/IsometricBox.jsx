import React from 'react';
export const project = (x, y, z = 0) => [+(x - y).toFixed(2) * .86, (x + y) * .5 - z];
export const point = (x, y, z = 0) => project(x, y, z).join(',');
export function Box({ x=0, y=0, z=0, w=35, d=35, h=35, tone='steel', ...props }) {
  const a=point(x,y,z+h),b=point(x+w,y,z+h),c=point(x+w,y+d,z+h),e=point(x,y+d,z+h);
  return <g className={'iso-box '+tone} {...props}>
    <polygon className="box-left" points={`${e} ${c} ${point(x+w,y+d,z)} ${point(x,y+d,z)}`}/>
    <polygon className="box-right" points={`${b} ${c} ${point(x+w,y+d,z)} ${point(x+w,y,z)}`}/>
    <polygon className="box-top" points={`${a} ${b} ${c} ${e}`}/>
  </g>;
}
