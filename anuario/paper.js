// El papel se curva alrededor de un cilindro oblicuo. u es la distancia
// a su eje. Antes de la curva la hoja descansa, al terminar queda invertida.
const PI = Math.PI;
const clamp = n => Math.min(1, Math.max(0,n));
export const ease = t => (t=clamp(t),t*t*(3-2*t));
function surface() {
  const el = document.createElement('canvas');
  return el.getContext('2d', {alpha:true});
}
function size(ctx,w,h) {
  const el=ctx.canvas;
  if(el.width<w || el.width>w*1.45) el.width=Math.ceil(w*1.05);
  if(el.height<h || el.height>h*1.45) el.height=Math.ceil(h*1.05);
  ctx.setTransform(1,0,0,1,0,0);
  ctx.clearRect(0,0,el.width,el.height);
}
function ramp(ctx,a,b,stops) {
  const brush=ctx.createLinearGradient(a,0,b,0);
  for(const [v,c] of stops) brush.addColorStop(v,c);
  return brush;
}
// Proyección del papel en el espacio de lectura, con tangencias continuas.
export function project(u,d,r) {
  if(u<=d) return u;
  const arc=u-d;
  return arc<PI*r ? d+r*Math.sin(arc/r) : d+PI*r-arc;
}
export class Paper {
  constructor(el) {
    this.canvas=el;
    this.ctx=el.getContext('2d');
    this.texture=surface();
    this.rotated=surface();
  }
  start(image,{w,h,sw,gap},dir,corner,frame) {
    this.direction=dir;
    this.corner=corner;
    this.w=w;
    this.h=h;
    this.gap=gap;
    this.side=sw;
    const factor=this.scale=Math.min(2,Math.max(1,window.devicePixelRatio||1),1040/w);
    const extra=this.extra=1.18*w+gap;
    const pad=this.pad=.38*w;
    const width=extra+w+.12*w, height=h+2*pad;
    const canvas=this.canvas;
    Object.assign(canvas.style,{width:width+'px',height:height+'px',
      left:(dir>0?-extra:-.12*w)+'px',top:-pad+'px'});
    canvas.width=Math.ceil(width*factor);
    canvas.height=Math.ceil(height*factor);
    size(this.texture,w*factor,h*factor);
    this.texture.setTransform(factor*dir,0,0,factor,dir>0?0:w*factor,0);
    this.texture.imageSmoothingQuality='high';
    this.texture.drawImage(image,0,0,w,h);
    // El último cuadro visible acompaña el pliegue al levantar la hoja.
    if(frame){
      const {video,area}=frame;
      this.texture.drawImage(video,area.x*w,area.y*h,area.w*w,area.h*h);
      if(frame.overlay?.naturalWidth)this.texture.drawImage(frame.overlay,0,0,w,h);
    }
  }
  end() {
    this.canvas.width=this.canvas.height=1;
    this.rotated.canvas.width=this.rotated.canvas.height=1;
    this.texture.canvas.width=this.texture.canvas.height=1;
  }
  draw(t) {
    const {w,h,scale:k,ctx:c,rotated:rot,texture,side,extra,pad,gap,direction:dir}=this;
    // En el giro, la esquina se levanta antes que el borde superior.
    const wave=Math.sin(PI*t);
    const angle=this.corner*(.26*(1-t)+.055*wave);
    const nx=Math.cos(angle),ny=Math.sin(angle);
    const low=Math.min(0,h*ny), high=w*nx+Math.max(0,h*ny);
    const top=Math.min(0,-w*ny), tall=h*nx+w*Math.abs(ny), wide=high-low;
    const d=high-wide*t, r=Math.max(.0001,w*(.069*wave+.016*Math.sin(PI*Math.sqrt(t))));
    const settle=ease((t-.68)/.32);
    const blend=1-ease((t-.72)/.28);
    c.setTransform(1,0,0,1,0,0);
    c.clearRect(0,0,c.canvas.width,c.canvas.height);
    if(!blend) return;
    if(t<=.0001) {
      c.setTransform(dir*k,0,0,k,(dir>0?extra:1.12*w)*k,pad*k);
      c.drawImage(texture.canvas,0,0,w*k,h*k,0,0,w,h);
      return;
    }
    // Textura única en coordenadas del pliegue, sin recomprimir la página.
    size(rot,k*(wide+2),k*(tall+2));
    rot.setTransform(k*nx,-k*ny,k*ny,k*nx,-k*low,-k*top);
    rot.drawImage(texture.canvas,0,0,w*k,h*k,0,0,w,h);
    rot.setTransform(1,0,0,1,0,0);
    c.setTransform(dir*k,0,0,k,(dir>0?extra:w*1.12)*k,pad*k);
    // Sombra sobre la página que va quedando a la vista.
    c.save();
    c.beginPath(); c.rect(0,0,w,h); c.clip();
    c.rotate(angle);
    c.globalAlpha=Math.min(1,t*15)*blend;
    c.fillStyle=ramp(c,d+r,d+r+w*(.042+.17*wave),[
      [0,'rgba(1,7,16,.48)'],[.22,'rgba(1,7,16,.22)'],[.63,'rgba(1,7,16,.055)'],[1,'rgba(1,7,16,0)']]);
    c.fillRect(d,top,wide,tall);
    c.restore();

    // La hoja doblada se acomoda sobre la vista lateral del ejemplar.
    const shrink=1-(1-side/w)*settle;
    c.translate(-gap*settle,(1-shrink)*h*.5);
    c.scale(shrink,shrink);
    c.rotate(angle);
    c.translate(0,top);
    c.globalAlpha=blend;
    function strip(a,b,x,y,overlap=0) {
      a=Math.max(low,a); b=Math.min(high,b);
      if(b-a<.0001 || Math.abs(y-x)<.00001) return;
      c.save();
      c.translate(x,0);
      if(y<x) c.scale(-1,1);
      c.drawImage(rot.canvas,(a-low)*k,0,(b-a)*k,tall*k,0,0,Math.abs(y-x)+overlap,tall);
      c.restore();
    }
    function curve(start,end) {
      const n=Math.max(3,Math.ceil(r*k*.47));
      const stop=Math.min(high,end), step=(stop-start)/n;
      if(stop<=start) return;
      for(let j=0;j<n;j++) {
        const a=start+j*step, b=a+step;
        strip(a,b,project(a,d,r),project(b,d,r),.6/k);
      }
    }
    const middle=d+r*PI*.5, end=d+r*PI;
    strip(low,d,low,d,.5/k);
    curve(d,middle);
    if(high<=middle) return;

    // Sombra de la parte levantada. El contorno se calcula en el propio papel.
    const corners=[[0,0],[w,0],[w,h],[0,h]].map(([x,y])=>[x*nx+y*ny,y*nx-x*ny-top]);
    const rim=[];
    for(let i=0;i<4;i++) {
      const a=corners[i],b=corners[(i+1)%4];
      if(a[0]>=middle) rim.push(a);
      if((a[0]>middle)!==(b[0]>middle)) {
        const f=(middle-a[0])/(b[0]-a[0]);
        rim.push([middle,a[1]+(b[1]-a[1])*f]);
      }
    }
    if(rim.length>2) {
      c.save();c.beginPath();
      for(const [u,v] of rim)c.lineTo(project(u,d,r),v);
      c.closePath();
      c.fillStyle='#0a102447';
      c.shadowColor='rgba(0,0,0,.66)';
      c.shadowOffsetX=-dir*r*.16*k;c.shadowOffsetY=.28*r*k;
      c.shadowBlur=Math.max(2,r*k*.78);
      c.fill(); c.restore();
    }

    // En el dorso se trasluce la tinta del anverso. La franja luminosa y la
    // sombra de contacto siguen el radio de la curva, incluso al retroceder.
    rot.globalCompositeOperation='source-atop';
    const fade=clamp((t-.62)/.38);
    const lum=1-fade*.46;
    const paper=(v,a=.90)=>'rgba('+Math.round(v*lum)+','+Math.round(v*lum)+','+Math.min(255,Math.round((v+3)*lum))+','+a+')';
    rot.fillStyle=ramp(rot,(middle-low)*k,(end-low+r*3.3)*k,[
      [0,paper(153,.96)],[.055,paper(204,.94)],[.18,paper(250,.93)],
      [.27,paper(255,.96)],[.42,paper(242,.93)],[.68,paper(217,.91)],[1,paper(229,.89)]]);
    rot.fillRect(0,0,rot.canvas.width,rot.canvas.height);
    rot.globalCompositeOperation='source-over';
    curve(middle,end);
    if(high>end)strip(end,high,d,project(high,d,r),0);
  }
}
