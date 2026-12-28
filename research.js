// Page content. Bilingual values are [English, Simplified Chinese].
const profile = {
  name:'Ronghao Yu', chinese:'虞镕浩', email:'12532125@zju.edu.cn',
  github:'https://github.com/Erwin2233', hf:'https://huggingface.co/RHYu2233',
  cv:'Ronghao-Yu-CV.pdf', advisor:'https://april.zju.edu.cn/team/dr-yong-liu/',
  university:'https://www.zju.edu.cn/english/', school:'https://www.cse.zju.edu.cn/',
  code:'https://github.com/Erwin2233/LaCT-Motion', checkpoint:'https://huggingface.co/RHYu2233/LaCT-Motion-SFT'
};

const papers = [
  {
    id:'blade', short:'BLADE', venue:'AAAI', year:2027, key:'yu2027blade',
    title:'BLADE: Bidirectional Latent Adapter Encoding with Direction-Aware Reinforcement for Unified Text-Motion Learning',
    authors:['Ronghao Yu','Chao Xu','Xiyue Bai','Juncheng Wang','Yang Liu','Yimo Shao','Baigui Sun','Yong Liu','Shujun Wang'],
    equal:3, conference:'Proceedings of the AAAI Conference on Artificial Intelligence', accepted:true,
    link:'https://github.com/Erwin2233/BLADE/blob/main/BLADE%20-%20Bidirectional%20Latent%20Adapter%20Encoding%20with%20Direction-Aware%20Reinforcement%20for%20Unified%20Text-Motion%20Learning.pdf',
    linkLabel:'PDF', repository:'https://github.com/Erwin2233/BLADE', openreview:'https://openreview.net/forum?id=RbMOJDzF4e',
    topic:['Text ↔ Motion','文本与动作双向生成'],
    alt:['A sequence of poses paired with a sentence in both directions','文字描述与连续动作之间的双向对应关系'],
    question:['Can one model both perform an instruction and describe what it sees?', '同一个模型能否根据指令生成动作，也能看懂动作并描述它？'],
    method:['BLADE learns to replace written reasoning steps with 16 continuous latent states. A shared adapter adjusts each state for the task. We reward generated motion for matching the instruction and reference motion, and captions for capturing what people wrote about the movement.','BLADE 在训练中逐步用 16 个连续的隐状态替代文字推理步骤。共享适配器根据任务调整每一步的状态。生成动作时，模型根据动作与指令和参考动作的匹配程度获得奖励。描述动作时，奖励取决于生成的文字与多条人工描述在用词和语义上的一致性。'],
    result:['We tested both models on 4,640 HumanML3D examples in batches of 32. Compared with our retrained UniMo baseline, BLADE achieved a 2.90× speedup for motion generation and a 2.91× speedup for captioning.','在 HumanML3D 的 4,640 个测试样本上，我们每批评测 32 个样本。BLADE 的动作生成和动作描述速度分别是我们重新训练的 UniMo 的 2.90 倍和 2.91 倍。'],
    metric:['Evaluation time per sample · UniMo = 100%','平均每个样本的评测耗时 · UniMo = 100%'],
    bars:[['UniMo','UniMo',100,'100%'],['Generation','动作生成',34.5,'34.5%'],['Captioning','动作描述',34.4,'34.4%']]
  },
  {
    id:'lact', short:'LaCT-Motion', venue:'ECCV', year:2026, key:'yu2026practice',
    title:'Practice Makes Perfect: From Explicit Decomposition to Reinforced Latent Planning in Text-to-Motion Generation',
    authors:['Ronghao Yu','Yang Liu','Juncheng Wang','Chao Xu','Yimo Shao','Baigui Sun','Yong Liu','Shan Luo'],
    equal:2, conference:'European Conference on Computer Vision',
    link:'https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/13122.pdf', code:profile.code, weights:profile.checkpoint,
    topic:['Latent planning','隐式动作规划'],
    alt:['A jump decomposed into steps and encoded as a latent plan','将跳跃分解为若干步骤并编码为隐式动作计划'],
    question:['Can a model plan a movement without spelling out every step?', '不逐字输出推理过程，模型还能规划动作吗？'],
    method:['We fine-tune Qwen2.5-3B-Instruct to break a movement into steps. A curriculum gradually replaces the written steps with continuous latent tokens. GRPO then rewards plans whose motions match both the instruction and a reference movement.','我们微调 Qwen2.5-3B-Instruct，将动作指令拆成步骤，再通过课程学习逐步把文字步骤替换为连续隐变量。最后使用 GRPO，使生成动作与文本指令和参考动作更一致。'],
    result:['On HumanML3D, LaCT-Motion reached a top-1 R-Precision of 0.577, compared with 0.515 for Motion-R1. Its FID was 0.167.','在 HumanML3D 上，LaCT-Motion 的 R-Precision Top-1 为 0.577，Motion-R1 为 0.515。LaCT-Motion 的 FID 为 0.167。'],
    metric:['R-Precision Top-1 · HumanML3D','R-Precision Top-1 · HumanML3D'],
    bars:[['Motion-R1','Motion-R1',51.5,'0.515'],['LaCT-Motion','LaCT-Motion',57.7,'0.577']]
  },
  {
    id:'vla', short:'TS-Mask VLA', venue:'IROS', year:2026, key:'yang2026tsmask',
    title:'TS-Mask VLA: 2D Temporal-Spatial Masking for Vision-Language-Action Model with Effective Bridging',
    authors:['Shengzhuo Yang','Ronghao Yu','Chuanjie Lv','Linpeng Peng','Hang Yu','Jie Ren','Jiajun Lv','Yong Liu'],
    conference:'IEEE/RSJ International Conference on Intelligent Robots and Systems',
    link:'https://arxiv.org/abs/2607.09818', pdf:'https://arxiv.org/pdf/2607.09818',
    topic:['Robot manipulation','机器人操作'],
    alt:['A robot arm reaching for an apple','机械臂沿轨迹抓取苹果'],
    question:['How can a robot coordinate the parts of an action over time?', '机器人如何在执行连续动作时保持各关节的协调？'],
    method:['TS-Mask VLA connects a vision-language model to a discrete diffusion action expert through bridge attention. Masking across time and action dimensions helps the model learn how parts of a movement fit together.','TS-Mask VLA 通过桥接注意力，把视觉语言模型与离散扩散动作模块连接起来。模型沿时间和动作维度进行掩码预测，学习不同动作之间的关系。'],
    result:['The 500M-parameter model achieved 95.7% average success in LIBERO simulation. On a UR5e robot, success averaged about 68% across placing an apple, pulling a tissue and flipping a pan, with 20 trials per task.','5 亿参数模型在 LIBERO 仿真中的平均成功率为 95.7%。在 UR5e 机械臂上，我们分别测试了摆放苹果、抽取纸巾和翻转平底锅，每项 20 次，平均成功率约为 68%。'],
    metric:['Success rate · separate evaluation settings','平均成功率 · 不同测试环境'],
    bars:[['LIBERO','LIBERO 仿真',95.7,'95.7%'],['UR5e','UR5e 真机',68,'≈68%']]
  },
  {
    id:'sign', short:'3DSignDiff', venue:'ICASSP', year:2025, key:'yu2025sign',
    title:'3DSignDiff: Towards 3D Sign Language Gesture Generation',
    authors:['Ronghao Yu','Yun Liu','Xiyue Bai','Rui Yang','Yingna Wu'],
    conference:'IEEE International Conference on Acoustics, Speech and Signal Processing',
    link:'https://doi.org/10.1109/ICASSP49660.2025.10890302', doi:'10.1109/ICASSP49660.2025.10890302',
    topic:['3D sign language','三维手语生成'],
    alt:['Hand landmarks and articulated fingers in a sign language gesture','呈现手语动作的关节及手部关键点'],
    question:['How can a long passage of text guide a continuous sequence of signs?', '如何根据一段长文本生成连续的手语动作？'],
    method:['3DSignDiff uses a staged diffusion model to generate continuous 3D sign language gestures from text. The task requires the model to connect hand movements across the full passage.','3DSignDiff 用分阶段的扩散模型将长文本转换为连续的三维手语动作。生成时，模型需要在整段文本的语境中衔接手部动作。'],
    result:['The paper describes a text-to-gesture pipeline that represents motion in three dimensions. The illustration shows the joints involved in a gesture.','论文介绍了从文本到三维手语动作的生成流程。图中展示了手势涉及的关节和手部关键点。']
  }
];

const schools=[
  ['2025 – 2029', 'Zhejiang University', '浙江大学', 'PhD in Electronic Information, expected June 2029', '电子信息博士在读，预计 2029 年 6 月毕业', 'Advisor · Prof. Yong Liu', '导师 · 刘勇教授'],
  ['2022 – 2025', 'ShanghaiTech University','上海科技大学','Master’s in Computer Science and Technology','计算机科学与技术硕士','Advisor · Prof. Rui Yang','导师 · 杨锐教授'],
  ['2018 – 2022', 'Zhejiang University of Technology','浙江工业大学','Bachelor’s in Data Science and Big Data Technology','数据科学与大数据技术学士','Ranked 1st in a cohort of 37','专业综合排名 1 / 37']
];
const computeGrant={
  title:['Project Lead, MiraclePlus Compute Grant','奇绩创坛算力资助项目负责人'],
  href:['https://www.miracleplus.com/en/compute/','https://www.miracleplus.com/compute/']
};
const honors=[
  ['2022–2024','ShanghaiTech University Academic Scholarship','上海科技大学学生学业奖学金'],
  ['2022','Outstanding Graduate of Zhejiang Province','浙江省优秀毕业生'],
  ['2019, 2020','Zhejiang Provincial Government Scholarship','浙江省政府奖学金'],
  ['2019, 2020','First-Class University Scholarship','校优秀学生一等奖学金'],
  ['2019','Alibaba Geek Program Grant','阿里极客项目资助']
];
const competitions=[
  ['','Most Creative Award, Tsinghua Hackathon','清华黑客松最具创意奖'],
  ['','Third Place, AdventureX Hackathon','AdventureX 黑客松季军'],
  ['2021','Second Prize, Mathematical Contest in Modeling','美国大学生数学建模竞赛二等奖'],
  ['2020','Second Prize, China Undergraduate Mathematical Contest in Modeling','全国大学生数学建模竞赛二等奖'],
  ['2020','Second Prize, Asia and Pacific Mathematical Contest in Modeling','亚太地区大学生数学建模竞赛二等奖']
];
