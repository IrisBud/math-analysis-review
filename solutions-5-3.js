(() => {
  const R = String.raw;
  const bookPages = {example:['103','103–104'], exercise:['104','104','104','104','104','104']};
  const answerPages = ['188','188','188–189','189','189','189'];

  function add(kind, n, type, focus, statement, solution, exam, guidance, variant, variantSolution) {
    const page = bookPages[kind][n-1];
    const pdf = page.split('–').map(value => Number(value)+13).join('–');
    window.REVIEW_SOLUTIONS['5.3:' + kind + ':' + n] = {
      type, focus, statement, solution, exam, guidance, variant, variantSolution,
      reference:'华师大《数学分析》第六版上册 §5.3，印刷第 '+page+' 页（PDF 第 '+pdf+' 页）。',
      solutionSource: kind === 'example' ? '对照第六版例题并补足方向条件。' : '对照答案资料印刷第 '+answerPages[n-1]+' 页。斜率式失效时直接用切向量或割线。',
      variantSource:'自编，练习本题的参数或几何条件。',
      verification:'题面、答案资料与数学步骤已逐题核对。'
    };
  }

  add('example', 1, 'calculation', '椭圆的参数斜率',
    R`由上半椭圆 \(x=a\cos t,\ y=b\sin t,\ 0<t<\pi\) 确定 \(y=y(x)\)，求其导数，其中 \(a,b>0\)。`,
    R`在该区间内 \(x'=-a\sin t<0\)，因此参数能确定单值函数。\(y'=b\cos t\) 是对参数的导数。两者相除得 \(\frac{dy}{dx}=-\frac ba\cot t\)。`,
    R`\(\frac{dy}{dx}=\frac{b\cos t}{-a\sin t}=-\frac ba\cot t\)，其中 \(0<t<\pi\)。`,
    '先确认参数分母非零。对 x 求导与对参数求导需要区分。',
    R`下半椭圆 \(x=3\cos t,\ y=2\sin t,\ \pi<t<2\pi\) 在 \(x=\frac32\) 处的切线斜率是多少？`,
    R`唯一参数 \(t=\frac{5\pi}{3}\)。\(\frac{dy}{dx}=-\frac23\cot t=\frac{2}{3\sqrt3}\)。`);

  add('example', 2, 'proof', '对数螺线的径向角',
    R`证明对数螺线 \(r=e^{\frac{\theta}{2}}\) 各点的切线与向径夹角恒定。`,
    R`在径向单位向量 \((\cos\theta,\sin\theta)\) 与其逆时针正交向量 \((-\sin\theta,\cos\theta)\) 下，切向量的分量为 \((r',r)\)。这里 \(r'=\frac12r>0\)，故相对于向径的有向角为 \(\arctan 2\)，与 \(\theta\) 无关。这一分量计算同样适用于切线相对极轴竖直的点。`,
    R`切向量的径向、横向分量为 \(r',r\)，其中 \(r'=\frac r2>0\)，所以 \(\tan\varphi=\frac r{r'}=2\)，即 \(\varphi=\arctan2\)。`,
    '把切向量分解到向径和垂直向径两个方向。',
    R`对于 \(r=e^{-2\theta}\)，求沿参数增加方向的切向量与向径的有向角，并求切线与向径所在直线的锐角。`,
    R`分量为 \((-2r,r)\)，落在第二象限。有向角为 \(\pi-\arctan\frac12\)，相应两直线的锐角为 \(\arctan\frac12\)。`);

  add('exercise', 1, 'calculation', '参数导数商及消参复查',
    R`求 \(\frac{dy}{dx}\)。(1) \(x=\cos^4t,\ y=\sin^4t\)，在 \(t=\frac\pi3\) 处。(2) \(x=\frac t{1+t},\ y=\frac{1-t}{1+t}\)，其中 \(t>0\)。`,
    R`(1) \(x'=-4\cos^3t\sin t,\ y'=4\sin^3t\cos t\)。在指定点相除得 \(-\tan^2(\frac\pi3)=-3\)。

(2) \(x'=\frac1{(1+t)^2},\ y'=-\frac2{(1+t)^2}\)，相除得 \(-2\)。也可直接消参得到 \(y=1-2x\)。`,
    R`(1) \(\left.\frac{y'}{x'}\right|_{t=\frac\pi3}=-3\)。(2) \(y=1-2x\)，斜率为 \(-2\)。`,
    '对 t 分别求导即可。若两个分式分母相同，也可尝试先消参。',
    R`若 \(x=\frac{t-1}{t+1},\ y=\frac{3t+1}{t+1},\ t>0\)，求 \(\frac{dy}{dx}\) 并确定 \(x\) 的取值范围。`,
    R`\(y=x+2\)，故导数为 1。又 \(x=1-\frac2{t+1}\)，从 \(t>0\) 得 \(x\in(-1,1)\)。`);

  add('exercise', 2, 'calculation', '摆线指定参数的斜率',
    R`设 \(x=a(t-\sin t),\ y=a(1-\cos t)\)，求 \(t=\frac\pi2\) 和 \(t=\pi\) 的 \(\frac{dy}{dx}\)。`,
    R`对非退化摆线 \(a\ne0\)，\(x'=a(1-\cos t),\ y'=a\sin t\)。指定参数的分母均非零，斜率分别为 \(\frac{1}{1}=1\) 与 \(\frac0{2}=0\)。当 \(a=0\) 时曲线退化成一点，不能由该参数表示求斜率。`,
    R`\(\frac{dy}{dx}=\frac{\sin t}{1-\cos t}\)，代入两点得 \(1,0\)（\(a\ne0\)）。`,
    '先对参数求导，再代指定参数。a 为零时不能约去。',
    R`当 \(a>0\) 时求该摆线在 \(t=\frac{3\pi}2\) 处的切线方程。`,
    R`切点为 \(\bigl(a(\frac{3\pi}2+1),a\bigr)\)，斜率为 \(-1\)。切线为 \(y-a=-[x-a(\frac{3\pi}2+1)]\)。`);

  add('exercise', 3, 'calculation', '参数曲线的切线与法线',
    R`曲线 \(x=1-t^2,\ y=t-t^2\)。在 (1) \(t=1\)，(2) \(t=\frac{\sqrt2}{2}\) 处分别求切线、法线方程。`,
    R`\(x'=-2t,\ y'=1-2t\)，在两点有 \(m=\frac{2t-1}{2t}\ne0\)，法线斜率为 \(-\frac1m\)。

(1) \(P=(0,0)\)，切线 \(y=\frac x2\)，法线 \(y=-2x\)。

(2) \(P=(\frac12,\frac{\sqrt2-1}{2})\)。切线 \(y-\frac{\sqrt2-1}{2}=\frac{\sqrt2-1}{\sqrt2}(x-\frac12)\)，法线 \(y-\frac{\sqrt2-1}{2}=-\frac{\sqrt2}{\sqrt2-1}(x-\frac12)\)。`,
    R`斜率 \(m=\frac{2t-1}{2t}\)。把两切点代入点斜式，依次得 \(y=\frac x2,\ y=-2x\)，以及 \(y-\frac{\sqrt2-1}{2}=\frac{\sqrt2-1}{\sqrt2}(x-\frac12)\)、\(y-\frac{\sqrt2-1}{2}=-\frac{\sqrt2}{\sqrt2-1}(x-\frac12)\)。`,
    '切点与斜率分别由参数求得。斜率为零或无限时用几何方向处理法线。',
    R`曲线 \(x=t^2,\ y=t+t^2\)，求 \(t=0\) 处的切线和法线。`,
    R`切点 \((0,0)\)，切向量 \((0,1)\) 沿竖直方向，故切线 \(x=0\)，法线 \(y=0\)。`);

  add('exercise', 4, 'proof', '圆渐开线的法线距离',
    R`设 \(a>0\)。证明曲线 \(x=a(\cos t+t\sin t),\ y=a(\sin t-t\cos t)\) 上各点的法线到原点的距离等于 \(a\)。`,
    R`当 \(t\ne0\)，切向量为 \(at(\cos t,\sin t)\)，所以法线为 \(X\cos t+Y\sin t=x\cos t+y\sin t=a\)。此式也包含水平或竖直法线。\(t=0\) 时切点为 \((a,0)\)。由 \((\cos t-1)+t\sin t\sim\frac12t^2\) 得 \(x-a\sim\frac a2t^2\)。由 \(\cos t\le\frac{\sin t}t\le1\)（充分小的非零 \(t\)），得 \(|\sin t-t\cos t|\le|t|(1-\cos t)=O(|t|^3)\)，即 \(y=o(t^2)\)。因此割线趋向水平直线，法线 \(X=a\)。由单位法向量长度为 1，距离均为 \(a\)。`,
    R`\(t\ne0\) 的法线写作 \(X\cos t+Y\sin t=a\)，距离为 \(a\)。\(t=0\) 时由 \(x-a\sim\frac a2t^2,\ y=o(t^2)\) 得切线水平，法线 \(X=a\)，结论仍成立。`,
    '一般点用方向向量的点积。参数导数同时为零时检查割线。',
    R`把原曲线整体平移向量 \((p,q)\)。求平移后法线到点 \((p,q)\) 的距离，并写出 \(t=0\) 的法线。`,
    R`平移后法线为 \((X-p)\cos t+(Y-q)\sin t=a\)，到 \((p,q)\) 的距离恒为 \(a\)。在 \(t=0\) 它为 \(X=p+a\)。`);

  add('exercise', 5, 'proof', '圆的切线方向与极角',
    R`证明圆 \(r=2a\sin\theta\)（\(a>0\)）上任一点的切线与向径的夹角等于向径的极角。说明向径在原点的情形。`,
    R`取 \(0<\theta<\pi\)，此时 \(r>0\)。相对于向径，沿参数增加方向的切向量分量为 \((r',r)=2a(\cos\theta,\sin\theta)\)。向量与向径的夹角恰为 \(\theta\)，包括 \(r'=0\) 的直角情形。若采用两直线之间的较小夹角，则为 \(\min(\theta,\pi-\theta)\)。在原点圆仍有切线，零向径本身没有方向，角度等式在该点只可作相应极限解释。`,
    R`对 \(0<\theta<\pi\)，切向量在径向坐标的分量是 \(2a(\cos\theta,\sin\theta)\)，其方向角就是 \(\theta\)。原点没有非零向径。`,
    '极角决定径向基底。用两个分量可以在正切未定义处保留结论。',
    R`令 \(r=2a\cos\theta\)（\(a>0\)），并取 \(-\frac\pi2<\theta<\frac\pi2\)。求沿参数增加的切向量相对向径的角。`,
    R`\((r',r)=2a(-\sin\theta,\cos\theta)=2a(\cos(\theta+\frac\pi2),\sin(\theta+\frac\pi2))\)，故所求角为 \(\theta+\frac\pi2\)。`);

  add('exercise', 6, 'calculation', '心形线的切线夹角与尖点',
    R`求心形线 \(r=a(1+\cos\theta)\) 的切线与切点向径间的夹角。取 \(a>0,\ 0\le\theta<2\pi\)。`,
    R`对 \(\theta\ne\pi\)，在径向基底下切向量为 \((r',r)=2a\cos(\frac\theta2)(-\sin(\frac\theta2),\cos(\frac\theta2))\)。因此以 \([0,\pi)\) 表示的切线相对向径的方向差为 \(\frac{\theta+\pi}{2}\)（\(0\le\theta<\pi\)）或 \(\frac{\theta-\pi}{2}\)（\(\pi<\theta<2\pi\)）。其中 \(\theta=0\) 时为直角。若取两直线的较小夹角，则是 \(\frac{|\theta-\pi|}{2}\)。\(\theta=\pi\) 对应尖点，割线的极限方向沿极轴，但该点向径为零，没有夹角。`,
    R`\((r',r)\) 与 \((-\sin(\frac\theta2),\cos(\frac\theta2))\) 平行，故夹角按模 \(\pi\) 为 \(\frac{\theta+\pi}{2}\)，较小夹角为 \(\frac{|\theta-\pi|}{2}\)。尖点的零向径没有方向。`,
    '先由半角公式化简两个方向分量，再选定角度的取值约定。',
    R`心形线改为 \(r=a(1-\cos\theta)\)。指出尖点，并求 \(\theta=\frac\pi2\) 处切线与向径的较小夹角。`,
    R`尖点为 \(\theta=0\) 对应的原点。在 \(\theta=\frac\pi2\)，\(r'=a,r=a\)，两等正分量给出 \(\frac\pi4\)。`);
})();
