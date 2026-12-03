(() => {
  const R = String.raw;
  const examplePages = ['111','111','112','112','113','113–114'];
  const answerPages = ['194','194–195','195–196','196','197','197'];
  function add(kind, n, type, focus, statement, solution, exam, guidance, variant, variantSolution) {
    const book = kind === 'example' ? examplePages[n-1] : '114';
    const pdf = book.split('–').map(page => Number(page)+13).join('–');
    window.REVIEW_SOLUTIONS['5.5:' + kind + ':' + n] = {
      type, focus, statement, solution, exam, guidance, variant, variantSolution,
      reference:'华师大《数学分析》第六版上册 §5.5，印刷第 '+book+' 页（PDF 第 '+pdf+' 页）。',
      solutionSource:kind==='example'?'对照第六版教材例题，补充计算或误差含义。':'对照答案资料印刷第 '+answerPages[n-1]+' 页，按第六版重新核算。',
      variantSource:'自编，练习对应的微分计算或线性近似。',
      verification:'题面、答案资料与数学步骤已逐题核对。'
    };
  }

  add('example',1,'calculation','乘积与复合的微分',
    R`求 \(y=x^2\ln x+\cos(x^2)\) 的微分。`,
    R`在对数的定义域内，两项分别使用乘积和复合微分法。最后把两项的微分相加。

在 \(x>0\)，由乘积及链式法则，
\[\begin{aligned}
\mathrm d(x^2\ln x)&=2x\ln x\,\mathrm dx+x\,\mathrm dx,\\
\mathrm d(\cos(x^2))&=-2x\sin(x^2)\,\mathrm dx.
\end{aligned}\]
故 \(\mathrm dy=x[2\ln x+1-2\sin(x^2)]\,\mathrm dx\)。`,
    R`在 \(x>0\)，由乘积及链式法则，
\[\begin{aligned}
\mathrm d(x^2\ln x)&=2x\ln x\,\mathrm dx+x\,\mathrm dx,\\
\mathrm d(\cos(x^2))&=-2x\sin(x^2)\,\mathrm dx.
\end{aligned}\]
故 \(\mathrm dy=x[2\ln x+1-2\sin(x^2)]\,\mathrm dx\)。`,
    '每项先求对应的一阶导数，再将系数乘自变量的微分。',
    R`求 \(y=x\ln x+\sin(x^2)\) 在 \(x=1\) 的微分，以及 \(dx=0.01\) 时的微分值。`,
    R`\(dy=(1+\ln x+2x\cos(x^2))\,dx\)。在 1 的微分为 \((1+2\cos1)\,dx\)，令 \(dx=0.01\) 后为 \(0.01(1+2\cos1)\)。`);

  add('example',2,'calculation','一阶微分形式不变',
    R`求 \(y=e^{\sin(ax+b)}\) 的微分。`,
    R`内层先保留自己的微分，最后从内向外逐级代回。若 \(a=0\)，内层是常数，微分为 0。

令 \(u=ax+b,\ v=\sin u\)。三层分别可导，且
\[\begin{aligned}
\mathrm du&=a\,\mathrm dx,\\
\mathrm dv&=\cos u\,\mathrm du,\\
\mathrm dy&=e^v\,\mathrm dv.
\end{aligned}\]
依次代入，得 \(\mathrm dy=ae^{\sin(ax+b)}\cos(ax+b)\,\mathrm dx\)。该式在全轴成立。`,
    R`令 \(u=ax+b,\ v=\sin u\)。三层分别可导，且
\[\begin{aligned}
\mathrm du&=a\,\mathrm dx,\\
\mathrm dv&=\cos u\,\mathrm du,\\
\mathrm dy&=e^v\,\mathrm dv.
\end{aligned}\]
依次代入，得 \(\mathrm dy=ae^{\sin(ax+b)}\cos(ax+b)\,\mathrm dx\)。该式在全轴成立。`,
    '一阶微分可以先保留内层的微分，最后依次换成 dx。',
    R`令 \(x=t^2,\ y=e^{\cos x}\)。把 \(dy\) 写成 \(dx\) 的形式和 \(dt\) 的形式。`,
    R`\(dy=-e^{\cos x}\sin x\,dx=-2te^{\cos(t^2)}\sin(t^2)\,dt\)，其中 \(dx=2t\,dt\)。`);

  add('example',3,'calculation','中间变量与二阶微分',
    R`设 \(y=\sin x,\ x=t^2\)，分别通过直接对 \(t\) 求导和二阶复合微分公式求 \(d^2y\)。`,
    R`固定 \(t\) 为独立变量。由于 \(x=t^2\)，二阶微分的复合法则中还包括 \(\mathrm d^2 x\)。

（直接代入）\(y=\sin(t^2)\)，所以
\[\begin{aligned}
\tfrac{\mathrm dy}{\mathrm dt}&=2t\cos(t^2),\\
\tfrac{\mathrm d^2y}{\mathrm dt^2}&=2\cos(t^2)-4t^2\sin(t^2).
\end{aligned}\]
故 \(\mathrm d^2y=[2\cos(t^2)-4t^2\sin(t^2)](\mathrm dt)^2\)。

（复合微分）由 \(\mathrm dy=\cos x\,\mathrm dx\)，
\[
\mathrm d^2y=-\sin x\,(\mathrm dx)^2+\cos x\,\mathrm d^2x .
\]
代入 \(x=t^2,\ \mathrm dx=2t\,\mathrm dt,\ \mathrm d^2x=2(\mathrm dt)^2\)，得
\[
\begin{aligned}
&\mathrm d^2y\\
&=[-4t^2\sin(t^2)+2\cos(t^2)](\mathrm dt)^2.
\end{aligned}
\]`,
    R`（直接代入）\(y=\sin(t^2)\)，所以
\[\begin{aligned}
\tfrac{\mathrm dy}{\mathrm dt}&=2t\cos(t^2),\\
\tfrac{\mathrm d^2y}{\mathrm dt^2}&=2\cos(t^2)-4t^2\sin(t^2).
\end{aligned}\]
故 \(\mathrm d^2y=[2\cos(t^2)-4t^2\sin(t^2)](\mathrm dt)^2\)。

（复合微分）由 \(\mathrm dy=\cos x\,\mathrm dx\)，
\[
\mathrm d^2y=-\sin x\,(\mathrm dx)^2+\cos x\,\mathrm d^2x .
\]
代入 \(x=t^2,\ \mathrm dx=2t\,\mathrm dt,\ \mathrm d^2x=2(\mathrm dt)^2\)，得
\[
\begin{aligned}
&\mathrm d^2y\\
&=[-4t^2\sin(t^2)+2\cos(t^2)](\mathrm dt)^2.
\end{aligned}
\]`,
    'dx 本身依赖 t 时，第二次微分也要作用于 dx。',
    R`设 \(x=t^3,\ y=e^x\)。用二阶微分公式求 \(d^2y\)，再在 \(t=1\) 代值。`,
    R`\(d^2y=e^x(dx)^2+e^x\,d^2x\)，其中 \(dx=3t^2dt,\ d^2x=6t(dt)^2\)。结果 \(e^{t^3}(9t^4+6t)(dt)^2\)，在 1 为 \(15e(dt)^2\)。`);

  add('example',4,'calculation','三角函数的一阶近似',
    R`用微分求 \(\sin33^\circ\) 的近似值。`,
    R`取一个正弦和余弦都能精确计算的邻近角。三角函数的导数按弧度计，先换算增量。

设 \(f(x)=\sin x\)，取 \(x_0=\tfrac\pi6\)，增量 \(h=3^\circ=\tfrac\pi{60}\) 弧度。由 \(f'(x_0)=\cos x_0=\tfrac{\sqrt3}{2}\)，用微分近似得
\[\begin{aligned}
\sin33^\circ&\approx f(x_0)+f'(x_0)h\\
&=\tfrac12+\tfrac{\sqrt3\pi}{120}
\approx0.5453 .
\end{aligned}\]`,
    R`设 \(f(x)=\sin x\)，取 \(x_0=\tfrac\pi6\)，增量 \(h=3^\circ=\tfrac\pi{60}\) 弧度。由 \(f'(x_0)=\cos x_0=\tfrac{\sqrt3}{2}\)，用微分近似得
\[\begin{aligned}
\sin33^\circ&\approx f(x_0)+f'(x_0)h\\
&=\tfrac12+\tfrac{\sqrt3\pi}{120}
\approx0.5453 .
\end{aligned}\]`,
    '三角函数求导以弧度计。把角度差换成弧度，再乘相应导数。',
    R`用 \(60^\circ\) 附近的一阶微分估算 \(\cos61^\circ\)。`,
    R`\(dx=\frac\pi{180}\)，\(d(\cos x)=-\frac{\sqrt3}{2}\frac\pi{180}\)，所以 \(\cos61^\circ\approx\frac12-\frac{\sqrt3\pi}{360}\approx0.4849\)。`);

  add('example',5,'calculation','摆钟周期与累计快慢',
    R`摆钟原周期为 \(1\,\mathrm{s}\)。冬天摆长最多缩短 \(0.01\,\mathrm{cm}\)，估算每天最多快几秒。`,
    R`摆长缩短使同样时间内的摆动次数增多。先求一次摆动节省的时间，再换算为一天的显示差。

用厘米、秒计，设 \(g\approx980\,\mathrm{cm\,s^{-2}}\)，\(T(l)=2\pi\sqrt{\tfrac lg}\)。由 \(T(l_0)=1\,\mathrm s\) 得 \(l_0=\tfrac g{4\pi^2}\)（代入秒、厘米数值）。故
\[
T'(l_0)=\tfrac{\pi}{\sqrt{g l_0}}=\tfrac{2\pi^2}{g}.
\]
最大缩短时 \(\Delta l=-0.01\,\mathrm{cm}\)，由微分估计
\[
\Delta T\approx-\tfrac{0.02\pi^2}{980}\,\mathrm s
\approx-0.0002014\,\mathrm s.
\]
新周期为 \(1+\Delta T\) 秒（\(\Delta T\) 以秒计），一天比原先多指示
\[
\begin{aligned}
&86400\bigl(\tfrac1{1+\Delta T}-1\bigr)\\
&\approx -86400\Delta T\approx17.4
\end{aligned}
\]
秒。若像书中先将每周期差舍入为 \(0.0002\) 秒，得 \(17.28\) 秒。`,
    R`用厘米、秒计，设 \(g\approx980\,\mathrm{cm\,s^{-2}}\)，\(T(l)=2\pi\sqrt{\tfrac lg}\)。由 \(T(l_0)=1\,\mathrm s\) 得 \(l_0=\tfrac g{4\pi^2}\)（代入秒、厘米数值）。故
\[
T'(l_0)=\tfrac{\pi}{\sqrt{g l_0}}=\tfrac{2\pi^2}{g}.
\]
最大缩短时 \(\Delta l=-0.01\,\mathrm{cm}\)，由微分估计
\[
\Delta T\approx-\tfrac{0.02\pi^2}{980}\,\mathrm s
\approx-0.0002014\,\mathrm s.
\]
新周期为 \(1+\Delta T\) 秒（\(\Delta T\) 以秒计），一天比原先多指示
\[
\begin{aligned}
&86400\bigl(\tfrac1{1+\Delta T}-1\bigr)\\
&\approx -86400\Delta T\approx17.4
\end{aligned}
\]
秒。若像书中先将每周期差舍入为 \(0.0002\) 秒，得 \(17.28\) 秒。`,
    '先求周期变化，再乘一天约有的周期数。周期缩短表示钟走快。',
    R`原周期为 \(2\,\mathrm{s}\) 的摆钟，摆长伸长约 \(0.02\%\)。用线性近似估算它每天慢几秒。`,
    R`\(T\) 与 \(\sqrt l\) 成正比，相对周期变化约为摆长相对变化的一半，即 \(0.01\%=0.0001\)。一天约慢 \(86400\cdot0.0001=8.64\,\mathrm{s}\)。`);

  add('example',6,'calculation','球体积的绝对和相对误差',
    R`测得球的直径为 \(42\,\mathrm{cm}\)，仪器精度为 \(0.05\,\mathrm{cm}\)，估计由此计算球体积时的绝对误差和相对误差。`,
    R`体积误差用标称直径处的微分估计。相对误差由绝对误差除以标称体积得到。

球体积 \(V(d)=\tfrac\pi6d^3\)，在 \(d_0=42\,\mathrm{cm}\) 处有
\[
\mathrm dV=\tfrac\pi2 d_0^2\,\mathrm dd .
\]
测量误差绝对值不超过 \(0.05\,\mathrm{cm}\)，故体积绝对误差的一阶估计最大约为
\[
\tfrac\pi2\cdot42^2\cdot0.05
\approx138.54\,\mathrm{cm^3}.
\]
相对误差的绝对值估计为
\[
\begin{aligned}
\tfrac{|\mathrm dV|}{V(d_0)}&=\tfrac3{42}\cdot0.05\\
&\approx0.003571=0.3571\%.
\end{aligned}
\]
若直接算体积差，增加直径的一侧误差较大，最大绝对误差为 \(V(42.05)-V(42)\approx138.71\,\mathrm{cm^3}\)。`,
    R`球体积 \(V(d)=\tfrac\pi6d^3\)，在 \(d_0=42\,\mathrm{cm}\) 处有
\[
\mathrm dV=\tfrac\pi2 d_0^2\,\mathrm dd .
\]
测量误差绝对值不超过 \(0.05\,\mathrm{cm}\)，故体积绝对误差的一阶估计最大约为
\[
\tfrac\pi2\cdot42^2\cdot0.05
\approx138.54\,\mathrm{cm^3}.
\]
相对误差的绝对值估计为
\[
\begin{aligned}
\tfrac{|\mathrm dV|}{V(d_0)}&=\tfrac3{42}\cdot0.05\\
&\approx0.003571=0.3571\%.
\end{aligned}
\]
若直接算体积差，增加直径的一侧误差较大，最大绝对误差为 \(V(42.05)-V(42)\approx138.71\,\mathrm{cm^3}\)。`,
    '微分给出误差的一阶估计。若需严格上界，应代允许的端点求实际变化。',
    R`圆柱高度准确为 \(10\,\mathrm{cm}\)，半径读数为 \(3\,\mathrm{cm}\) 且误差不超过 \(0.01\,\mathrm{cm}\)。求体积相对误差的一阶估计。`,
    R`以 \(r\) 为唯一测量变量，\(V=10\pi r^2\)，故 \(\frac{|dV|}V=\frac{2|dr|}r\)。代读数和误差限得 \(\frac{0.02}3\approx0.667\%\)。`);

  add('exercise',1,'calculation','函数增量减去微分',
    R`对 \(y=x^2\) 取 \(x=1\)。当 \(\Delta x=0.1,0.01\) 时，\(\Delta y-dy\) 各为多少？`,
    R`函数增量中会出现二次项，微分只取其中的一次项。所以作差后恰好留下这个二次项。

设 \(h=\Delta x\)。在 \(x=1\)，
\[\begin{aligned}
\Delta y&=(1+h)^2-1=2h+h^2,\\
\mathrm dy&=2h,\qquad \Delta y-\mathrm dy=h^2.
\end{aligned}\]
取 \(h=0.1\) 得 \(0.01\)，取 \(h=0.01\) 得 \(0.0001\)。`,
    R`设 \(h=\Delta x\)。在 \(x=1\)，
\[\begin{aligned}
\Delta y&=(1+h)^2-1=2h+h^2,\\
\mathrm dy&=2h,\qquad \Delta y-\mathrm dy=h^2.
\end{aligned}\]
取 \(h=0.1\) 得 \(0.01\)，取 \(h=0.01\) 得 \(0.0001\)。`,
    '把真实增量与线性部分分别算出，比较被省略的项。',
    R`用 \(y=x^3\) 在 \(x=2\) 处的微分估算增量。求估计值与真实增量的差，以 \(h=\Delta x\) 表示。`,
    R`微分估计为 \(12h\)，真实增量是 \(12h+6h^2+h^3\)。估计减真实等于 \(-6h^2-h^3\)。`);

  add('exercise',2,'calculation','六种函数的微分与边界',
    R`求函数的微分。(1) \(y=x+2x^2-\frac13x^3+x^4\)；(2) \(y=x\ln x-x\)；(3) \(y=x^2\cos2x\)；(4) \(y=\frac{x}{1-x^2}\)；(5) \(y=e^{ax}\sin bx\)；(6) \(y=\arcsin\sqrt{1-x^2}\)。`,
    R`每小问先算一阶导数，再乘 \(\mathrm dx\)。最后一问还要在绝对值接点和根式定义域端点验证可导性。

（1）全轴上各项可导，逐项相加得
\[
\mathrm dy=(1+4x-x^2+4x^3)\,\mathrm dx.
\]

（2）当 \(x>0\)，\((x\ln x-x)'=\ln x+x\cdot\tfrac1x-1=\ln x\)，故 \(\mathrm dy=\ln x\,\mathrm dx\)。

（3）全轴上，\(x^2\) 的导数是 \(2x\)，\(\cos2x\) 的导数是 \(-2\sin2x\)。乘积法则给
\[
\mathrm dy=(2x\cos2x-2x^2\sin2x)\,\mathrm dx .
\]

（4）当 \(x\ne\pm1\)，令 \(q=1-x^2\ne0\)。由 \(q'=-2x\)，
\[
y'=\tfrac{q-xq'}{q^2}=\tfrac{1+x^2}{(1-x^2)^2}.
\]
故 \(\mathrm dy=\tfrac{1+x^2}{(1-x^2)^2}\,\mathrm dx\)。

（5）对实参数 \(a,b\)，两个因子在全轴可导。由 \((e^{ax})'=ae^{ax}\)、\((\sin bx)'=b\cos bx\)，
\[
\mathrm dy=e^{ax}(a\sin bx+b\cos bx)\,\mathrm dx .
\]

（6）定义域为 \([-1,1]\)。由主值范围，\(y=\arccos|x|\)。因此在 \(0<|x|<1\)，
\[
\mathrm dy=-\tfrac{\operatorname{sgn}x}{\sqrt{1-x^2}}\,\mathrm dx .
\]
在 0，因 \(\arccos |h|-\tfrac\pi2=-\arcsin|h|\sim-|h|\)，左右导数分别为 \(1,-1\)，没有微分。在端点 \(|x|=1-h\) 令 \(h\downarrow0\)，则 \(1-\cos y=h\)，所以 \(y\sim\sqrt{2h}\)。除以到端点的有符号增量后，差商绝对值发散，两端也没有有限的相应单侧微分。`,
    R`（1）全轴上各项可导，逐项相加得
\[
\mathrm dy=(1+4x-x^2+4x^3)\,\mathrm dx.
\]

（2）当 \(x>0\)，\((x\ln x-x)'=\ln x+x\cdot\tfrac1x-1=\ln x\)，故 \(\mathrm dy=\ln x\,\mathrm dx\)。

（3）全轴上，\(x^2\) 的导数是 \(2x\)，\(\cos2x\) 的导数是 \(-2\sin2x\)。乘积法则给
\[
\mathrm dy=(2x\cos2x-2x^2\sin2x)\,\mathrm dx .
\]

（4）当 \(x\ne\pm1\)，令 \(q=1-x^2\ne0\)。由 \(q'=-2x\)，
\[
y'=\tfrac{q-xq'}{q^2}=\tfrac{1+x^2}{(1-x^2)^2}.
\]
故 \(\mathrm dy=\tfrac{1+x^2}{(1-x^2)^2}\,\mathrm dx\)。

（5）对实参数 \(a,b\)，两个因子在全轴可导。由 \((e^{ax})'=ae^{ax}\)、\((\sin bx)'=b\cos bx\)，
\[
\mathrm dy=e^{ax}(a\sin bx+b\cos bx)\,\mathrm dx .
\]

（6）定义域为 \([-1,1]\)。由主值范围，\(y=\arccos|x|\)。因此在 \(0<|x|<1\)，
\[
\mathrm dy=-\tfrac{\operatorname{sgn}x}{\sqrt{1-x^2}}\,\mathrm dx .
\]
在 0，因 \(\arccos |h|-\tfrac\pi2=-\arcsin|h|\sim-|h|\)，左右导数分别为 \(1,-1\)，没有微分。在端点 \(|x|=1-h\) 令 \(h\downarrow0\)，则 \(1-\cos y=h\)，所以 \(y\sim\sqrt{2h}\)。除以到端点的有符号增量后，差商绝对值发散，两端也没有有限的相应单侧微分。`,
    '先验证求导公式的定义域。反三角与平方根同时出现时可先化简函数本身。',
    R`求 \(y=\arccos\sqrt{1-4x^2}\) 在 \(0<|x|<\frac12\) 的微分，并说明 0 是否可微。`,
    R`\(y=\arcsin(2|x|)\)，故 \(dy=\frac{2\operatorname{sgn}x}{\sqrt{1-4x^2}}\,dx\)。在 0 左右导数为 \(-2,2\)，无微分。`);

  add('exercise',3,'calculation','乘积与商的三阶微分',
    R`求两组函数的 \(d^3(uv),d^3(\frac uv)\)。(1) \(u=\ln x,\ v=e^x\)。(2) \(u=e^{\frac x2},\ v=\cos2x\)。`,
    R`独立变量是 \(x\)，所以三阶微分是三阶导数乘 \((\mathrm dx)^3\)。求商时，把分母变成乘积的倒数因子。

当 \(p,q\) 三阶可导时，
\[
\begin{aligned}
(pq)'''&=p'''q+3p''q'\\
&\quad+3p'q''+pq'''.
\end{aligned}
\]

（1）\(x>0\)。令 \(p=\ln x\)，则 \(p'=\tfrac1x,\ p''=-\tfrac1{x^2},\ p'''=\tfrac2{x^3}\)。乘积对应 \(q=e^x\)，前三阶导数都等于 \(q\)。商对应 \(q=e^{-x}\)，前三阶分别为 \(-q,q,-q\)。代入得到
\[
\begin{aligned}
&\tfrac{\mathrm d^3(uv)}{(\mathrm dx)^3}\\
&=e^x\bigl(\ln x+\tfrac3x-\tfrac3{x^2}+\tfrac2{x^3}\bigr),\\
&\tfrac{\mathrm d^3(\tfrac uv)}{(\mathrm dx)^3}\\
&=e^{-x}\bigl(-\ln x+\tfrac3x+\tfrac3{x^2}+\tfrac2{x^3}\bigr).
\end{aligned}
\]
各式右端乘以 \((\mathrm dx)^3\) 即得两项三阶微分。

（2）此时 \(p=e^{\frac x2}\)，\(p^{(j)}=2^{-j}p\)。乘积中 \(q=\cos2x\)，其前三阶为 \(-2\sin2x,-4\cos2x,8\sin2x\)。代入得
\[
\begin{aligned}
&\mathrm d^3(uv)\\
&=p(\tfrac{13}{2}\sin2x-\tfrac{47}{8}\cos2x)(\mathrm dx)^3.
\end{aligned}
\]
求商时需 \(\cos2x\ne0\)。设 \(S=\sec2x,\ T=\tan2x\)，则 \(T'=2(1+T^2)\)，依次求得
\[\begin{aligned}
S'&=2ST,\\
S''&=4S(1+2T^2),\\
S'''&=8ST(5+6T^2).
\end{aligned}\]
用公式计算 \((pS)'''\)，提出 \(pS\) 后多项式为
\[
48T^3+12T^2+\tfrac{83}{2}T+\tfrac{49}{8}.
\]
所以商的三阶微分等于该多项式乘 \(pS(\mathrm dx)^3\)。`,
    R`当 \(p,q\) 三阶可导时，
\[
\begin{aligned}
(pq)'''&=p'''q+3p''q'\\
&\quad+3p'q''+pq'''.
\end{aligned}
\]

（1）\(x>0\)。令 \(p=\ln x\)，则 \(p'=\tfrac1x,\ p''=-\tfrac1{x^2},\ p'''=\tfrac2{x^3}\)。乘积对应 \(q=e^x\)，前三阶导数都等于 \(q\)。商对应 \(q=e^{-x}\)，前三阶分别为 \(-q,q,-q\)。代入得到
\[
\begin{aligned}
&\tfrac{\mathrm d^3(uv)}{(\mathrm dx)^3}\\
&=e^x\bigl(\ln x+\tfrac3x-\tfrac3{x^2}+\tfrac2{x^3}\bigr),\\
&\tfrac{\mathrm d^3(\tfrac uv)}{(\mathrm dx)^3}\\
&=e^{-x}\bigl(-\ln x+\tfrac3x+\tfrac3{x^2}+\tfrac2{x^3}\bigr).
\end{aligned}
\]
各式右端乘以 \((\mathrm dx)^3\) 即得两项三阶微分。

（2）此时 \(p=e^{\frac x2}\)，\(p^{(j)}=2^{-j}p\)。乘积中 \(q=\cos2x\)，其前三阶为 \(-2\sin2x,-4\cos2x,8\sin2x\)。代入得
\[
\begin{aligned}
&\mathrm d^3(uv)\\
&=p(\tfrac{13}{2}\sin2x-\tfrac{47}{8}\cos2x)(\mathrm dx)^3.
\end{aligned}
\]
求商时需 \(\cos2x\ne0\)。设 \(S=\sec2x,\ T=\tan2x\)，则 \(T'=2(1+T^2)\)，依次求得
\[\begin{aligned}
S'&=2ST,\\
S''&=4S(1+2T^2),\\
S'''&=8ST(5+6T^2).
\end{aligned}\]
用公式计算 \((pS)'''\)，提出 \(pS\) 后多项式为
\[
48T^3+12T^2+\tfrac{83}{2}T+\tfrac{49}{8}.
\]
所以商的三阶微分等于该多项式乘 \(pS(\mathrm dx)^3\)。`,
    '把商化成乘积。对三角函数分母使用正割和正切作为中间记号。',
    R`以 \(x\) 为自变量求 \(d^3(x^2e^{-x})\)，并在 \(x=0\) 给出系数。`,
    R`三阶乘积公式给 \(d^3(x^2e^{-x})=e^{-x}(-x^2+6x-6)(dx)^3\)，在 0 的系数为 \(-6\)。`);

  add('exercise',4,'calculation','四种基点的一阶近似',
    R`利用微分估算 (1) \(\sqrt[3]{1.02}\)，(2) \(\ln2.7\)，(3) \(\tan45^\circ10'\)，(4) \(\sqrt{26}\)。`,
    R`用 \(f(x_0+h)\approx f(x_0)+f'(x_0)h\)。每问选能精确求出函数值和导数的基点。 旧答案资料第（2）问写作常用对数，此处按第六版的自然对数计算。

（1）\(f(x)=\sqrt[3]x\)，取 \(x_0=1,\ h=0.02\)。因 \(f'(1)=\tfrac13\)，得 \(\sqrt[3]{1.02}\approx1+\tfrac{0.02}{3}\approx1.0067\)。

（2）第六版用自然对数。取 \(f(x)=\ln x,\ x_0=e,\ h=2.7-e\)。由 \(f(e)=1,\ f'(e)=\tfrac1e\)，有
\[
\ln2.7\approx1+\tfrac{2.7-e}e=\tfrac{2.7}{e}\approx0.9933.
\]

（3）\(f(x)=\tan x\)，取 \(x_0=\tfrac\pi4\)。10 角分等于 \(\tfrac\pi{1080}\) 弧度，且 \(f'(x_0)=\sec^2(\tfrac\pi4)=2\)，故近似为 \(1+\tfrac\pi{540}\approx1.0058\)。

（4）\(f(x)=\sqrt x\)，取 \(x_0=25,\ h=1\)。因 \(f(25)=5,\ f'(25)=\tfrac1{10}\)，得 \(\sqrt{26}\approx5.1\)。`,
    R`（1）\(f(x)=\sqrt[3]x\)，取 \(x_0=1,\ h=0.02\)。因 \(f'(1)=\tfrac13\)，得 \(\sqrt[3]{1.02}\approx1+\tfrac{0.02}{3}\approx1.0067\)。

（2）第六版用自然对数。取 \(f(x)=\ln x,\ x_0=e,\ h=2.7-e\)。由 \(f(e)=1,\ f'(e)=\tfrac1e\)，有
\[
\ln2.7\approx1+\tfrac{2.7-e}e=\tfrac{2.7}{e}\approx0.9933.
\]

（3）\(f(x)=\tan x\)，取 \(x_0=\tfrac\pi4\)。10 角分等于 \(\tfrac\pi{1080}\) 弧度，且 \(f'(x_0)=\sec^2(\tfrac\pi4)=2\)，故近似为 \(1+\tfrac\pi{540}\approx1.0058\)。

（4）\(f(x)=\sqrt x\)，取 \(x_0=25,\ h=1\)。因 \(f(25)=5,\ f'(25)=\tfrac1{10}\)，得 \(\sqrt{26}\approx5.1\)。`,
    '找邻近且函数值、导数都容易算的点。确认对数底数和三角角度单位。',
    R`用微分估算 \(\sqrt[3]{7.94}\) 和 \(\ln(1.04)\)。`,
    R`立方根在 8 的导数为 \(\frac1{12}\)，估计 \(2-\frac{0.06}{12}=1.995\)。自然对数在 1 的导数为 1，估计 \(0+0.04=0.04\)。`);

  add('exercise',5,'calculation','由体积误差反推半径精度',
    R`为了使计算出的球体积准确到 \(1\%\)，度量半径 \(r\) 时允许的相对误差至多约为多少？`,
    R`半径和体积的相对误差都是无量纲的。体积含半径的三次方，所以线性误差比是 3。

设 \(r>0\)，\(V=\tfrac43\pi r^3\)，则 \(\mathrm dV=4\pi r^2\,\mathrm dr\)，所以
\[
\tfrac{\mathrm dV}{V}=3\tfrac{\mathrm dr}{r}.
\]
由 \(|\tfrac{\mathrm dV}{V}|\le0.01\) 得 \(|\tfrac{\mathrm dr}{r}|\le\tfrac{0.01}{3}\)。故半径相对误差至多约为 \(0.333\%\)。

若按标称半径作分母，要求实际体积误差严格不超过 \(1\%\)，令半径相对误差限为 \(\varepsilon\)。因 \((1+\varepsilon)^3-1\) 大于 \(1-(1-\varepsilon)^3\)，只需解 \((1+\varepsilon)^3\le1.01\)，得 \(\varepsilon\le\sqrt[3]{1.01}-1\approx0.3322\%\)。`,
    R`设 \(r>0\)，\(V=\tfrac43\pi r^3\)，则 \(\mathrm dV=4\pi r^2\,\mathrm dr\)，所以
\[
\tfrac{\mathrm dV}{V}=3\tfrac{\mathrm dr}{r}.
\]
由 \(|\tfrac{\mathrm dV}{V}|\le0.01\) 得 \(|\tfrac{\mathrm dr}{r}|\le\tfrac{0.01}{3}\)。故半径相对误差至多约为 \(0.333\%\)。`,
    '半径在体积公式里是三次幂，体积的相对微分是半径相对微分的三倍。',
    R`圆的面积按半径计算。若面积相对误差的线性估计不超过 \(0.4\%\)，半径相对误差约应控制在多少？`,
    R`\(A=\pi r^2\)，\(\frac{dA}A=2\frac{dr}r\)，故半径相对误差约不超过 \(0.2\%\)。`);

  add('exercise',6,'calculation','扇形面积测量误差比较',
    R`半径 \(2\,\mathrm m\)、中心角 \(55^\circ\) 的扇形工件，可通过测中心角或相应弦长检验面积。量角最大误差 \(0.5^\circ\)，量弦最大误差 \(3\,\mathrm{mm}\)。半径视为已知，哪一种结果较精确？`,
    R`比较两种测量对同一个面积量的影响。角度要换成弧度，长度误差要换成米。

按弧度记中心角 \(\theta\)，按米记弦长 \(l\)。当 \(r=2\,\mathrm m\) 时，
\[
A=2\theta,\qquad l=4\sin(\tfrac\theta2).
\]
所以 \(\mathrm dA=2\,\mathrm d\theta\)，\(\mathrm dl=2\cos(\tfrac\theta2)\,\mathrm d\theta\)。在 \(\theta=55^\circ\)，\(\cos(\tfrac\theta2)>0\)。

（测角）最大角误差 \(0.5^\circ=\tfrac\pi{360}\) 弧度，故面积误差约为 \(2\cdot\tfrac\pi{360}\approx0.01745\,\mathrm{m^2}\)。

（测弦）最大弦误差 \(3\,\mathrm{mm}=0.003\,\mathrm m\)。由 \(\mathrm dA=\tfrac{\mathrm dl}{\cos(\tfrac\theta2)}\)，面积误差约为 \(\tfrac{0.003}{\cos27.5^\circ}\approx0.00338\,\mathrm{m^2}\)。此值较小，故测弦长更精确。`,
    R`按弧度记中心角 \(\theta\)，按米记弦长 \(l\)。当 \(r=2\,\mathrm m\) 时，
\[
A=2\theta,\qquad l=4\sin(\tfrac\theta2).
\]
所以 \(\mathrm dA=2\,\mathrm d\theta\)，\(\mathrm dl=2\cos(\tfrac\theta2)\,\mathrm d\theta\)。在 \(\theta=55^\circ\)，\(\cos(\tfrac\theta2)>0\)。

（测角）最大角误差 \(0.5^\circ=\tfrac\pi{360}\) 弧度，故面积误差约为 \(2\cdot\tfrac\pi{360}\approx0.01745\,\mathrm{m^2}\)。

（测弦）最大弦误差 \(3\,\mathrm{mm}=0.003\,\mathrm m\)。由 \(\mathrm dA=\tfrac{\mathrm dl}{\cos(\tfrac\theta2)}\)，面积误差约为 \(\tfrac{0.003}{\cos27.5^\circ}\approx0.00338\,\mathrm{m^2}\)。此值较小，故测弦长更精确。`,
    '把误差都换成同一变量的变化后再比较。换算之前先统一单位。',
    R`半径 \(1\,\mathrm m\) 的扇形在中心角 \(60^\circ\) 附近。若量角误差至多 \(1^\circ\)，弦长测量要达到怎样的精度，线性估计才更好？`,
    R`\(l=2\sin(\frac\theta2)\)，\(l'=\cos(\frac\theta2)\)。量角对应弦长误差约 \(\cos30^\circ\frac\pi{180}=\frac{\sqrt3\pi}{360}\,\mathrm m\approx15.1\,\mathrm{mm}\)。直接量弦的误差限小于该值时，线性估计更好。`);
})();
