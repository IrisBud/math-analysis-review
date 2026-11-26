{
  const m=String.raw;
  const guides = [
    ['1','116–122','先确定闭区间连续、开区间可导，再从相等端值、割线斜率或导数符号选择定理。',[
      ['罗尔','端点值相等推出至少一个内点导数为零','多个零点时在相邻零点之间分别使用。'],
      ['拉格朗日','函数增量等于中间导数乘自变量增量','可推出导数界、增量界和单调性。'],
      ['严格单调','用导数定号或控制导数的零点','导数处处非负只直接给出不减。']]],
    ['2','122–130','含两种增量时找柯西形式。不定式先认形，洛必达每用一次都重新核对条件。',[
      ['柯西中值定理','同一个中值点联系两个函数的增量','商式用前验证分母增量及分母导数。'],
      ['洛必达','零比零或无穷比无穷，比较导数之比的极限','分母导数在去心邻域不为零，商极限须满足定理。'],
      ['差、乘积、幂','通分、改商或先取对数','取对数前底数须正，最后用指数还原。']]],
    ['3','130–137','极限中展开到第一个未抵消项。近似计算用拉格朗日余项给出可核验的绝对误差。',[
      ['泰勒系数','计算中心处各阶导数后除以对应阶乘','用换元时同时换算余项的阶。'],
      ['佩亚诺余项','给出高阶无穷小，适合求极限','先确定需要展开到的阶数。'],
      ['拉格朗日余项','用中心与自变量之间的一点的下一阶导数','在两点连成的区间上估计导数界。']]],
    ['4','137–142','先列驻点、不可导点和适用的端点，再区分局部极值与全局最大、最小值。',[
      ['导数换号','由正转负是极大，由负转正是极小','点处连续即可用两侧符号判别。'],
      ['高阶判别','首个非零阶为偶数时按系数正负判断','若条件不足，改回定义或一阶导数。'],
      ['全局最值','闭区间比较端点及内部候选值','开区间另检验两端趋势和取值可能性。']]],
    ['5','143–149','按教材约定，凸函数的图像在弦下，在任一切线上方。拐点需要左右凸凹性发生变化。',[
      ['弦与延森','两点加权不等式可推广至任意有限点','权重非负且和为 1，严格时看等号。'],
      ['凸性判据','可导时一阶导不减，二阶可导时二阶导非负','在一个区间内使用，跨间断点分开。'],
      ['拐点','左右凸凹性不同并有穿过曲线的切线','可有垂直切线，二阶导为零不能单独判定。']]],
    ['6','149–151','先列定义域、对称与截点，再列增减、极值、凸凹、拐点和各方向渐近线。',[
      ['定义域','将非连续点切分为不同分支','连续不可导点单独分析。'],
      ['导数表','分别登记一、二阶导数的符号','识别极值、拐点和垂直切线。'],
      ['渐近线','用函数与直线之差趋零检验','正负无穷分别算；有限点用单侧极限。']]],
    ['7','151–153','选学。先隔离根并检查迭代条件，最后以残差或夹逼区间确认精度。',[
      ['根隔离','利用端值异号和单调性','存在性和唯一性分别验证。'],
      ['牛顿切线法','由当前切线的横轴截点更新','检查非零导数、初值和迭代区间。'],
      ['误差控制','残差除以区间内导数绝对值的正下界','应验证最终舍入值，而非只看两次迭代之差。']]],
    ['total','153–155','从结论倒推端点、导数和差分的结构。先决定要构造零点、余项，还是单调量。',[
      ['构造相等端值','端点延拓、插值或整理商式','端点处的连续性必须明确。'],
      ['共用展开点','用同一中点消去项并估计余项','求界可取有限个余项的较大值。'],
      ['符号矛盾','在内点极值处聚焦必要条件','求导等式中先消去一阶项。']]]
  ];
  for(const [suffix,pages,summary,rows] of guides) {
    const id='6.'+suffix;
    window.REVIEW_NOTES[id]=summary;
    window.REVIEW_GUIDES[id]={
      location:'华师大第六版上册，印刷第 '+pages+' 页。',
      headers:['对象','判别或处理','适用条件'], rows,cues:[]
    };
  }

  const topics = {
    rolle:['6.1:exercise:1','6.1:exercise:12','6.total:exercise:1','6.total:exercise:4','6.total:exercise:19'],
    construct:['6.1:exercise:8','6.2:exercise:2','6.total:exercise:4','6.total:exercise:14','6.total:exercise:15'],
    endpoints:['6.2:example:1','6.2:exercise:2','6.total:exercise:3'],
    multiple:['6.1:exercise:9','6.total:exercise:4','6.total:exercise:12'],
    theta:['6.2:exercise:6','6.total:exercise:2','6.total:exercise:8'],
    increment:['6.1:exercise:4','6.1:exercise:5','6.total:exercise:5','6.total:exercise:13','6.total:exercise:18'],
    taylor:['6.3:example:4','6.3:example:5','6.3:exercise:5','6.total:exercise:4','6.total:exercise:8','6.total:exercise:12'],
    second:['6.1:exercise:9','6.5:example:2','6.5:exercise:6','6.total:exercise:19'],
    inequality:['6.1:exercise:7','6.4:exercise:9','6.5:exercise:6','6.5:exercise:8','6.total:exercise:5'],
    roots:['6.1:exercise:13','6.7:exercise:1','6.7:exercise:2','6.total:exercise:9'],
    shape:['6.4:exercise:10','6.5:exercise:1','6.6:exercise:2','6.6:exercise:7','6.total:exercise:10','6.total:exercise:11']
  };
  for(const [topic,ids] of Object.entries(topics)) {
    for(const id of ids) window.QUESTION_CLASSIFICATION[id].topics.push('mvt-'+topic);
  }

  const nodes = [
    ['root','微分中值定理',425,8,'由局部导数联系区间上的函数增量。先辨认结论，再找满足端值条件的函数。',m`\(f(b)-f(a)=f'(\xi)(b-a)\)`,'6.1:exercise:4'],
    ['theorems','中值定理的选用',115,91,'端值相等找零导数，单个增量找拉格朗日，两个相关增量找柯西。',m`\(f(a)=f(b)\ \Rightarrow\ \exists\xi:\ f'(\xi)=0\)`,'6.1:exercise:1'],
    ['local','展开与极限',425,91,'根据任务决定使用导数比、局部展开还是含点位的余项。',m`\(f(a+h)=T_n(a+h)+o(h^n)\)`,'6.3:example:4'],
    ['applications','研究函数性态',735,91,'一阶导数给增减和极值，二阶导数给凸凹，结合定义域和无穷远的极限作图。',m`\(f''\ge0\ \Rightarrow\ f'\text{ 不减}\)`,'6.6:exercise:2'],
    ['rolle','多次罗尔',10,180,'按顺序排列互异零点，在相邻间隔中找导数的零点，再降阶计数。',m`\(n+1\text{ 个零点}\ \Rightarrow\ \exists\xi:\ f^{(n)}(\xi)=0\)`,'6.1:exercise:12'],
    ['construct','构造辅助函数',195,180,'可先还原目标为导数，再用端点条件决定加不加线性修正。',m`\(G(x)=e^{-x}f(x),\quad G'=e^{-x}(f'-f)\)`,'6.total:exercise:14'],
    ['lhospital','不定式极限',380,180,'每次求导前确认不定式类型与分母导数；多层幂先取对数。',m`\(\lim \frac{f(x)}{g(x)}=\lim \frac{f'(x)}{g'(x)}\quad\text{（满足条件时）}\)`,'6.2:exercise:7'],
    ['taylor','泰勒余项',565,180,'佩亚诺余项用于比较阶数。拉格朗日余项可对误差给出显式界。',m`\(R_n=\frac{f^{(n+1)}(\xi)}{(n+1)!}h^{n+1}\)`,'6.3:exercise:4'],
    ['extrema','极值与最值',740,180,'定义域内的驻点、不可导点和端点都是最值候选。',m`\(f'>0\ \longrightarrow\ f'<0\quad\text{（极大）}\)`,'6.4:exercise:4'],
    ['cauchy','柯西中值定理',65,276,'找两个可导函数，使端点增量和中值导数同时匹配。',m`\((G(b)-G(a))F'(\xi)=(F(b)-F(a))G'(\xi)\)`,'6.total:exercise:3'],
    ['theta','中值点的位置',280,276,'把一个增量写成两种展开，比较下一阶项，得到比例参数的极限。',m`\(\xi=a+\theta h,\quad 0<\theta<1\)`,'6.total:exercise:8'],
    ['convex','凸性与拐点',500,276,'凸函数在弦下；拐点两侧凸凹相反，垂直切线也可能出现。',m`\(f(tx+(1-t)y)\le t f(x)+(1-t)f(y)\)`,'6.5:exercise:1'],
    ['graph','函数图像',695,276,'用截点、导数符号和渐近线组织草图，断点左右分开画。',m`\(f(x)-kx-b\to0\)`,'6.6:example:1'],
    ['newton','＊牛顿切线法',810,367,'先判唯一根，使用切线迭代，再给出残差对应的误差界。',m`\(x_{j+1}=x_j-\frac{f(x_j)}{f'(x_j)}\)`,'6.7:example:1'],
    ['total','章末综合练习',330,367,'遇到多个端点条件，可用插值后逐次罗尔，或在同一中点比较余项。',m`\(F(a)=F(b)=F'(a)=F'(b)=0\)`,'6.total:exercise:4']
  ];
  const links = [
    ['root','theorems'],['root','local'],['root','applications'],['theorems','rolle'],['theorems','construct'],
    ['theorems','cauchy'],['local','lhospital'],['local','taylor'],['taylor','theta'],
    ['applications','extrema'],['applications','convex'],['applications','graph'],['graph','newton'],['theta','total'],
    ['cauchy','lhospital','导数商的极限对应增量商。'],
    ['rolle','total','插值相减后，数清各阶的零点。'],
    ['taylor','extrema','用差值首个非零项的奇偶性辅助判断极值。'],
    ['convex','newton','凸性确定切线截点相对根所在的一侧。']
  ];
  window.REVIEW_MINDMAPS[6]={
    title:'微分中值定理及其应用',
    description:'从定理的条件出发，连接构造、近似、函数图像和误差检验。',
    nodes:nodes.map(([id,label,x,y,explanation,formula,question])=>({
      id,label,x,y,explanation,formula,question,
      reference:window.REVIEW_SOLUTIONS[question].reference
    })),
    edges:links.map(([from,to,text])=>({from,to,cross:Boolean(text),text}))
  };
}
