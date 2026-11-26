{
  const graph = (fn,x,y,lines=[],breaks=[]) => ({fn,x,y,lines,breaks});
  const power = x => Math.cbrt(x)**2;
  window.CHAPTER_SIX_GRAPHS = {
    '6.6:example:1':graph(x=>Math.cbrt((x-1)**2*(x+1)),[-4,4],[-4,4],[['line',1,-1/3]]),
    '6.6:exercise:1':graph(x=>x**3+6*x*x-15*x-20,[-9,5],[-60,105]),
    '6.6:exercise:2':graph(x=>x**3/(2*(x+1)**2),[-8,8],[-12,6],[['v',-1],['line',0.5,-1]],[-1]),
    '6.6:exercise:3':graph(x=>x-2*Math.atan(x),[-8,8],[-6,6],[['line',1,-Math.PI,0,8],['line',1,Math.PI,-8,0]]),
    '6.6:exercise:4':graph(x=>x*Math.exp(-x),[-2,6],[-2,0.7],[['line',0,0,0,6]]),
    '6.6:exercise:5':graph(x=>3*x**5-5*x**3,[-1.7,1.7],[-5,5]),
    '6.6:exercise:6':graph(x=>Math.exp(-x*x),[-3,3],[-0.2,1.2],[['line',0,0]]),
    '6.6:exercise:7':graph(x=>(x-1)*power(x),[-2,2],[-4,2]),
    '6.6:exercise:8':graph(x=>power(x)*(x-2)**2,[-1.2,3.6],[-0.5,5])
  };

  window.drawChapterSixGraphs = function (root) {
    for(const canvas of root.querySelectorAll('canvas[data-chapter-six-graph]')) {
      const {fn,x:[xmin,xmax],y:[ymin,ymax],lines,breaks} = window.CHAPTER_SIX_GRAPHS[canvas.dataset.chapterSixGraph];
      const ctx = canvas.getContext('2d');
      if(!ctx) continue;
      const {width,height}=canvas, pad=36;
      const px=x=>pad+(x-xmin)*(width-2*pad)/(xmax-xmin);
      const py=y=>height-pad-(y-ymin)*(height-2*pad)/(ymax-ymin);
      const segment=(x1,y1,x2,y2)=>{
        ctx.beginPath();
        ctx.moveTo(px(x1),py(y1));
        ctx.lineTo(px(x2),py(y2));
        ctx.stroke();
      };
      ctx.fillStyle='#fff';
      ctx.fillRect(0,0,width,height);
      ctx.save();
      ctx.beginPath();
      ctx.rect(pad,pad,width-2*pad,height-2*pad);
      ctx.clip();
      ctx.strokeStyle='#17726f';
      ctx.lineWidth=2;
      ctx.setLineDash([8,6]);
      for(const [kind,m,b,left=xmin,right=xmax] of lines) {
        if(kind==='v') segment(m,ymin,m,ymax);
        else segment(left,m*left+b,right,m*right+b);
      }
      ctx.setLineDash([]);
      ctx.strokeStyle='#a4b2ba';
      ctx.lineWidth=1.5;
      segment(xmin,0,xmax,0);
      segment(0,ymin,0,ymax);
      ctx.strokeStyle='#173e97';
      ctx.lineWidth=3.3;
      const cut=[xmin,...breaks,xmax];
      for(let j=1;j<cut.length;j++) {
        ctx.beginPath();
        for(let i=0;i<=720;i++) {
          const t=(i+0.001)/720.002, x=cut[j-1]+t*(cut[j]-cut[j-1]);
          const y=Math.max(-10*height,Math.min(10*height,py(fn(x))));
          if(i===0)ctx.moveTo(px(x),y);
          else ctx.lineTo(px(x),y);
        }
        ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle='#d3dbe3';
      ctx.strokeRect(pad,pad,width-2*pad,height-2*pad);
      ctx.fillStyle='#344753';
      ctx.font='22px system-ui';
      ctx.textAlign='center';
      for(const x of [xmin,0,xmax]) ctx.fillText(String(x),px(x),height-8);
      ctx.textAlign='left';
      ctx.fillText('x',width-22,py(0)-6);
      ctx.fillText('y',px(0)+7,23);
      ctx.textAlign='right';
      ctx.fillText(String(ymax),pad-5,pad+5);
      ctx.fillText(String(ymin),pad-5,height-pad);
    }
  };
}
