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
      verification:'题面已对照。公式及数值已首轮核算，注明近似的适用条件。'
    };
  }

  add('example',1,'calculation','乘积与复合的微分',
    R`求 \(y=x^2\ln x+\cos(x^2)\) 的微分。`,
    R`\(x>0\)。有 \(d(x^2\ln x)=2x\ln x\,dx+x\,dx\)，且 \(d(\cos(x^2))=-2x\sin(x^2)\,dx\)。所以 \(dy=x(2\ln x+1-2\sin(x^2))\,dx\)。`,
    R`对两项分别求导并乘 \(dx\)，得 \(dy=x(2\ln x+1-2\sin(x^2))\,dx\)。`,
    '每项先求对应的一阶导数，再将系数乘自变量的微分。',
    R`求 \(y=x\ln x+\sin(x^2)\) 在 \(x=1\) 的微分，以及 \(dx=0.01\) 时的微分值。`,
    R`\(dy=(1+\ln x+2x\cos(x^2))\,dx\)。在 1 的微分为 \((1+2\cos1)\,dx\)，令 \(dx=0.01\) 后为 \(0.01(1+2\cos1)\)。`);

  add('example',2,'calculation','一阶微分形式不变',
    R`求 \(y=e^{\sin(ax+b)}\) 的微分。`,
    R`设 \(u=ax+b,\ v=\sin u\)。一阶微分给 \(dy=e^v\,dv=e^{\sin u}\cos u\,du\)。再代 \(du=a\,dx\)，得 \(dy=ae^{\sin(ax+b)}\cos(ax+b)\,dx\)。`,
    R`\(dy=e^{\sin(ax+b)}d[\sin(ax+b)]=ae^{\sin(ax+b)}\cos(ax+b)\,dx\)。`,
    '一阶微分可以先保留内层的微分，最后依次换成 dx。',
    R`令 \(x=t^2,\ y=e^{\cos x}\)。把 \(dy\) 写成 \(dx\) 的形式和 \(dt\) 的形式。`,
    R`\(dy=-e^{\cos x}\sin x\,dx=-2te^{\cos(t^2)}\sin(t^2)\,dt\)，其中 \(dx=2t\,dt\)。`);

  add('example',3,'calculation','中间变量与二阶微分',
    R`设 \(y=\sin x,\ x=t^2\)，分别通过直接对 \(t\) 求导和二阶复合微分公式求 \(d^2y\)。`,
    R`直接代入 \(y=\sin(t^2)\)。对 \(t\) 求得 \(y'=2t\cos(t^2)\)，再求导得 \(y''=2\cos(t^2)-4t^2\sin(t^2)\)，故 \(d^2y=(2\cos(t^2)-4t^2\sin(t^2))(dt)^2\)。

用复合微分，\(d^2y=-\sin x\,(dx)^2+\cos x\,d^2x\)。代入 \(dx=2t\,dt,\ d^2x=2(dt)^2\) 得相同结果。`,
    R`以 \(t\) 为自变量，两种写法分别为 \((\sin(t^2))''(dt)^2\) 和 \(-\sin x\,(dx)^2+\cos x\,d^2x\)，代入均得 \((2\cos(t^2)-4t^2\sin(t^2))(dt)^2\)。`,
    'dx 本身依赖 t 时，第二次微分也要作用于 dx。',
    R`设 \(x=t^3,\ y=e^x\)。用二阶微分公式求 \(d^2y\)，再在 \(t=1\) 代值。`,
    R`\(d^2y=e^x(dx)^2+e^x\,d^2x\)，其中 \(dx=3t^2dt,\ d^2x=6t(dt)^2\)。结果 \(e^{t^3}(9t^4+6t)(dt)^2\)，在 1 为 \(15e(dt)^2\)。`);

  add('example',4,'calculation','三角函数的一阶近似',
    R`用微分求 \(\sin33^\circ\) 的近似值。`,
    R`以 \(x_0=\frac\pi6\) 为基点，\(dx=3^\circ=\frac\pi{60}\)。由 \(d(\sin x)=\cos x\,dx\)，线性估计
\[
\sin33^\circ\approx\frac12+\frac{\sqrt3\pi}{120}\approx0.5453.
\]
取三位小数约为 \(0.545\)。`,
    R`在 \(30^\circ\) 线性化，\(\sin33^\circ\approx\frac12+\frac{\sqrt3}{2}\frac\pi{60}\approx0.545\)。`,
    '三角函数求导以弧度计。把角度差换成弧度，再乘相应导数。',
    R`用 \(60^\circ\) 附近的一阶微分估算 \(\cos61^\circ\)。`,
    R`\(dx=\frac\pi{180}\)，\(d(\cos x)=-\frac{\sqrt3}{2}\frac\pi{180}\)，所以 \(\cos61^\circ\approx\frac12-\frac{\sqrt3\pi}{360}\approx0.4849\)。`);

  add('example',5,'calculation','摆钟周期与累计快慢',
    R`摆钟原周期为 \(1\,\mathrm{s}\)。冬天摆长最多缩短 \(0.01\,\mathrm{cm}\)，估算每天最多快几秒。`,
    R`设 \(T(l)=2\pi\sqrt{\frac lg}\)，以厘米和秒计 \(g\approx980\,\mathrm{cm\,s^{-2}}\)。由 \(T(l_0)=1\) 得 \(l_0=\frac g{4\pi^2}\)。\(T'(l_0)=\frac{2\pi^2}{g}\)，所以最大缩短时 \(\Delta T\approx-0.01\frac{2\pi^2}{980}\approx-0.0002014\,\mathrm{s}\)。钟的显示走得快，每天约快 \(86400|\Delta T|\approx17.4\,\mathrm{s}\)。教材先把周期差取为 \(0.0002\,\mathrm{s}\)，得 \(17.28\,\mathrm{s}\)。`,
    R`\(T'(l_0)=\frac{2\pi^2}{g}\)，故每周期约少 \(0.0002\,\mathrm{s}\)，每天约快 \(86400\cdot0.0002=17.28\,\mathrm{s}\)。`,
    '先求周期变化，再乘一天约有的周期数。周期缩短表示钟走快。',
    R`原周期为 \(2\,\mathrm{s}\) 的摆钟，摆长伸长约 \(0.02\%\)。用线性近似估算它每天慢几秒。`,
    R`\(T\) 与 \(\sqrt l\) 成正比，相对周期变化约为摆长相对变化的一半，即 \(0.01\%=0.0001\)。一天约慢 \(86400\cdot0.0001=8.64\,\mathrm{s}\)。`);

  add('example',6,'calculation','球体积的绝对和相对误差',
    R`测得球的直径为 \(42\,\mathrm{cm}\)，仪器精度为 \(0.05\,\mathrm{cm}\)，估计由此计算球体积时的绝对误差和相对误差。`,
    R`\(V(d)=\frac\pi6d^3,\ V(42)\approx38792.39\,\mathrm{cm^3}\)。在 \(d_0=42\) 处 \(|dV|=\frac\pi2 d_0^2|dd|\)。代入直径误差限 \(0.05\)，得体积绝对误差的线性估计约 \(138.54\,\mathrm{cm^3}\)，相对误差约 \(\frac{3}{42}\cdot0.05=0.003571\approx0.357\%\)。如要求真实最大绝对误差，由三次幂展开或递增性可直接算 \(V(42.05)-V(42)\approx138.71\,\mathrm{cm^3}\)。`,
    R`以 \(V=\frac\pi6d^3\) 微分，得 \(|dV|\approx138.54\,\mathrm{cm^3}\)，\(\frac{|dV|}{V}\approx\frac{3\cdot0.05}{42}=0.357\%\)。`,
    '微分给出误差的一阶估计。若需严格上界，应代允许的端点求实际变化。',
    R`圆柱高度准确为 \(10\,\mathrm{cm}\)，半径读数为 \(3\,\mathrm{cm}\) 且误差不超过 \(0.01\,\mathrm{cm}\)。求体积相对误差的一阶估计。`,
    R`以 \(r\) 为唯一测量变量，\(V=10\pi r^2\)，故 \(\frac{|dV|}V=\frac{2|dr|}r\)。代读数和误差限得 \(\frac{0.02}3\approx0.667\%\)。`);

  add('exercise',1,'calculation','函数增量减去微分',
    R`对 \(y=x^2\) 取 \(x=1\)。当 \(\Delta x=0.1,0.01\) 时，\(\Delta y-dy\) 各为多少？`,
    R`记 \(h=\Delta x\)。\(\Delta y=(1+h)^2-1=2h+h^2\)，而 \(dy=2h\)。因此差为 \(h^2\)，两次分别为 \(0.01,0.0001\)。`,
    R`\(\Delta y-dy=(\Delta x)^2\)，代入得 \(0.01,0.0001\)。`,
    '把真实增量与线性部分分别算出，比较被省略的项。',
    R`用 \(y=x^3\) 在 \(x=2\) 处的微分估算增量。求估计值与真实增量的差，以 \(h=\Delta x\) 表示。`,
    R`微分估计为 \(12h\)，真实增量是 \(12h+6h^2+h^3\)。估计减真实等于 \(-6h^2-h^3\)。`);

  add('exercise',2,'calculation','六种函数的微分与边界',
    R`求函数的微分。(1) \(y=x+2x^2-\frac13x^3+x^4\)；(2) \(y=x\ln x-x\)；(3) \(y=x^2\cos2x\)；(4) \(y=\frac{x}{1-x^2}\)；(5) \(y=e^{ax}\sin bx\)；(6) \(y=\arcsin\sqrt{1-x^2}\)。`,
    R`各式先求导，再乘自变量微分。

(1) \(dy=(1+4x-x^2+4x^3)\,dx\)。

(2) \(dy=\ln x\,dx\)（\(x>0\)）。乘积求导的常数项与最后一项抵消。

(3) \(dy=(2x\cos2x-2x^2\sin2x)\,dx\)。

(4) \(dy=\frac{1+x^2}{(1-x^2)^2}\,dx\)（\(x\ne\pm1\)）。

(5) \(dy=e^{ax}(a\sin bx+b\cos bx)\,dx\)。

(6) 定义域 \([-1,1]\)，可写成 \(y=\arccos |x|\)。在 \(0<|x|<1\)，\(dy=-\frac{\operatorname{sgn}x}{\sqrt{1-x^2}}\,dx\)。在 0 的两侧导数为 \(1,-1\)，在 \(\pm1\) 的有限单侧导数也不存在，故这些点没有通常的微分。`,
    R`六个 \(dy\) 依次为 \((1+4x-x^2+4x^3)\,dx\)、\(\ln x\,dx\)、\((2x\cos2x-2x^2\sin2x)\,dx\)、\(\frac{1+x^2}{(1-x^2)^2}\,dx\)、\(e^{ax}(a\sin bx+b\cos bx)\,dx\)、\(-\frac{\operatorname{sgn}x}{\sqrt{1-x^2}}\,dx\)（末项 \(0<|x|<1\)）。`,
    '先验证求导公式的定义域。反三角与平方根同时出现时可先化简函数本身。',
    R`求 \(y=\arccos\sqrt{1-4x^2}\) 在 \(0<|x|<\frac12\) 的微分，并说明 0 是否可微。`,
    R`\(y=\arcsin(2|x|)\)，故 \(dy=\frac{2\operatorname{sgn}x}{\sqrt{1-4x^2}}\,dx\)。在 0 左右导数为 \(-2,2\)，无微分。`);

  add('exercise',3,'calculation','乘积与商的三阶微分',
    R`求两组函数的 \(d^3(uv),d^3(\frac uv)\)。(1) \(u=\ln x,\ v=e^x\)。(2) \(u=e^{\frac x2},\ v=\cos2x\)。`,
    R`\(x\) 是自变量，故三阶微分等于三阶导数乘 \((dx)^3\)。对乘积用 \(p'''q+3p''q'+3p'q''+pq'''\)，商写成乘倒数再用相同公式。

(1) 由 \((\ln x)'=\frac1x,\ (\ln x)''=-\frac1{x^2},\ (\ln x)'''=\frac2{x^3}\) 得
\[
d^3(uv)=e^x(\ln x+\tfrac3x-\tfrac3{x^2}+\tfrac2{x^3})(dx)^3,
\]
\[
d^3(\tfrac uv)=e^{-x}(-\ln x+\tfrac3x+\tfrac3{x^2}+\tfrac2{x^3})(dx)^3,\quad x>0.
\]

(2) 对 \(e^{\frac x2}\cos2x\) 使用高阶乘积法则，得 \(d^3(uv)=e^{\frac x2}(\frac{13}{2}\sin2x-\frac{47}{8}\cos2x)(dx)^3\)。对商，记 \(S=\sec2x,\ T=\tan2x\)。\(S'=2ST,\ S''=4S(1+2T^2),\ S'''=8ST(5+6T^2)\)。因此
\[
d^3(\tfrac uv)=e^{\frac x2}S\left(48T^3+12T^2+\tfrac{83}{2}T+\tfrac{49}8\right)(dx)^3,\quad\cos2x\ne0.
\]`,
    R`(1) 对 \(e^{\pm x}\ln x\) 用三阶乘积公式，系数分别是 \(e^x(\ln x+\frac3x-\frac3{x^2}+\frac2{x^3})\) 和 \(e^{-x}(-\ln x+\frac3x+\frac3{x^2}+\frac2{x^3})\)。(2) 同理，积的系数为 \(e^{\frac x2}(\frac{13}{2}\sin2x-\frac{47}{8}\cos2x)\)。商以 \(S=\sec2x,\ T=\tan2x\) 记为 \(e^{\frac x2}S(48T^3+12T^2+\frac{83}{2}T+\frac{49}8)\)。以上系数各乘 \((dx)^3\)。`,
    '把商化成乘积。对三角函数分母使用正割和正切作为中间记号。',
    R`以 \(x\) 为自变量求 \(d^3(x^2e^{-x})\)，并在 \(x=0\) 给出系数。`,
    R`三阶乘积公式给 \(d^3(x^2e^{-x})=e^{-x}(-x^2+6x-6)(dx)^3\)，在 0 的系数为 \(-6\)。`);

  add('exercise',4,'calculation','四种基点的一阶近似',
    R`利用微分估算 (1) \(\sqrt[3]{1.02}\)，(2) \(\ln2.7\)，(3) \(\tan45^\circ10'\)，(4) \(\sqrt{26}\)。`,
    R`用 \(f(x_0+h)\approx f(x_0)+f'(x_0)h\)。

(1) 立方根在 1 处导数为 \(\frac13\)，取 \(h=0.02\)，约为 \(1+\frac{0.02}3\approx1.0067\)。

(2) 第六版此处是自然对数。取 \(x_0=e,\ h=2.7-e\)，约为 \(1+\frac{2.7-e}e=\frac{2.7}e\approx0.9933\)。提供的答案资料此问写成 \(\lg2.7\)，需区分。

(3) 基点 \(\frac\pi4\)，10 角分等于 \(\frac\pi{1080}\) 弧度，斜率为 2，约为 \(1+\frac\pi{540}\approx1.0058\)。

(4) 平方根在 25 处导数 \(\frac1{10}\)，取 \(h=1\)，约为 \(5.1\)。`,
    R`分别取基点 \(1,e,\frac\pi4,25\)。一阶近似依次为 \(1+\frac{0.02}3\)、\(\frac{2.7}e\)、\(1+\frac\pi{540}\)、\(5+\frac1{10}\)。`,
    '找邻近且函数值、导数都容易算的点。确认对数底数和三角角度单位。',
    R`用微分估算 \(\sqrt[3]{7.94}\) 和 \(\ln(1.04)\)。`,
    R`立方根在 8 的导数为 \(\frac1{12}\)，估计 \(2-\frac{0.06}{12}=1.995\)。自然对数在 1 的导数为 1，估计 \(0+0.04=0.04\)。`);

  add('exercise',5,'calculation','由体积误差反推半径精度',
    R`为了使计算出的球体积准确到 \(1\%\)，度量半径 \(r\) 时允许的相对误差至多约为多少？`,
    R`\(V=\frac43\pi r^3\)，所以相对微分 \(\frac{dV}{V}=3\frac{dr}r\)。按一阶估计，令其绝对值不超过 \(0.01\)，得半径相对误差约不超过 \(\frac1{300}\approx0.333\%\)。若按标称半径作分母并要求实际体积误差严格不超过 \(1\%\)，需取 \(\varepsilon\le\sqrt[3]{1.01}-1\approx0.3322\%\)，因为增加半径对应的体积改变量更大。`,
    R`\(\left|\frac{\Delta V}{V}\right|\approx3\left|\frac{\Delta r}r\right|\)，故半径的允许相对误差约为 \(\frac{0.01}3\approx0.33\%\)。`,
    '半径在体积公式里是三次幂，体积的相对微分是半径相对微分的三倍。',
    R`圆的面积按半径计算。若面积相对误差的线性估计不超过 \(0.4\%\)，半径相对误差约应控制在多少？`,
    R`\(A=\pi r^2\)，\(\frac{dA}A=2\frac{dr}r\)，故半径相对误差约不超过 \(0.2\%\)。`);

  add('exercise',6,'calculation','扇形面积测量误差比较',
    R`半径 \(2\,\mathrm m\)、中心角 \(55^\circ\) 的扇形工件，可通过测中心角或相应弦长检验面积。量角最大误差 \(0.5^\circ\)，量弦最大误差 \(3\,\mathrm{mm}\)。半径视为已知，哪一种结果较精确？`,
    R`记角为 \(\theta\)（弧度）、弦长为 \(l\)。\(A=2\theta\)，\(l=4\sin(\frac\theta2)\)，所以 \(dA=2\,d\theta\)，\(dl=2\cos(\frac\theta2)\,d\theta\)。量角的面积误差约 \(2\cdot\frac\pi{360}\approx0.01745\,\mathrm{m^2}\)。量弦引起的面积误差约 \(\frac{0.003}{\cos27.5^\circ}\approx0.00338\,\mathrm{m^2}\)。两者口径一致，因此量弦长更精确。`,
    R`把两种误差换成弦长比较。量角相当于弦长误差约 \(2\cos27.5^\circ\cdot\frac\pi{360}\approx0.0155\,\mathrm m\)，大于直接量弦的 \(0.003\,\mathrm m\)。故量弦更精确。`,
    '把误差都换成同一变量的变化后再比较。换算之前先统一单位。',
    R`半径 \(1\,\mathrm m\) 的扇形在中心角 \(60^\circ\) 附近。若量角误差至多 \(1^\circ\)，弦长测量要达到怎样的精度，线性估计才更好？`,
    R`\(l=2\sin(\frac\theta2)\)，\(l'=\cos(\frac\theta2)\)。量角对应弦长误差约 \(\cos30^\circ\frac\pi{180}=\frac{\sqrt3\pi}{360}\,\mathrm m\approx15.1\,\mathrm{mm}\)。直接量弦的误差限小于该值时，线性估计更好。`);
})();
