import type { FC } from 'react';

import Ace from '@/Ace';
import Adobe from '@/Adobe';
import Ai2 from '@/Ai2';
import Ai21 from '@/Ai21';
import Ai360 from '@/Ai360';
import AiHubMix from '@/AiHubMix';
import AiMass from '@/AiMass';
import AionLabs from '@/AionLabs';
import Anthropic from '@/Anthropic';
import Arcee from '@/Arcee';
import AssemblyAI from '@/AssemblyAI';
import Aws from '@/Aws';
import Aya from '@/Aya';
import BAAI from '@/BAAI';
import Baichuan from '@/Baichuan';
import BaiduCloud from '@/BaiduCloud';
import Bilibili from '@/Bilibili';
import BilibiliIndex from '@/BilibiliIndex';
import BurnCloud from '@/BurnCloud';
import ByteDance from '@/ByteDance';
import ChatGLM from '@/ChatGLM';
import Claude from '@/Claude';
import CodeGeeX from '@/CodeGeeX';
import CogView from '@/CogView';
import Cohere from '@/Cohere';
import Cursor from '@/Cursor';
import Dalle from '@/Dalle';
import Dbrx from '@/Dbrx';
import DeepCogito from '@/DeepCogito';
import DeepMind from '@/DeepMind';
import DeepSeek from '@/DeepSeek';
import Dolphin from '@/Dolphin';
import Doubao from '@/Doubao';
import ElevenLabs from '@/ElevenLabs';
import EssentialAI from '@/EssentialAI';
import type { IconAvatarProps } from '@/features/IconAvatar';
import type { IconCombineProps } from '@/features/IconCombine';
import Fireworks from '@/Fireworks';
import FishAudio from '@/FishAudio';
import Flux from '@/Flux';
import Gemini from '@/Gemini';
import Gemma from '@/Gemma';
import GLMV from '@/GLMV';
import Google from '@/Google';
import Grok from '@/Grok';
import Hunyuan from '@/Hunyuan';
import IBM from '@/IBM';
import Ideogram from '@/Ideogram';
import Inception from '@/Inception';
import Inflection from '@/Inflection';
import InternLM from '@/InternLM';
import Jimeng from '@/Jimeng';
import Jina from '@/Jina';
import Kling from '@/Kling';
import Kolors from '@/Kolors';
import Kwaipilot from '@/Kwaipilot';
import LG from '@/LG';
import Liquid from '@/Liquid';
import LLaVA from '@/LLaVA';
import LongCat from '@/LongCat';
import Menlo from '@/Menlo';
import Meta from '@/Meta';
import Microsoft from '@/Microsoft';
import Minimax from '@/Minimax';
import Mistral from '@/Mistral';
import Moonshot from '@/Moonshot';
import Morph from '@/Morph';
import Muse from '@/Muse';
import NanoBanana from '@/NanoBanana';
import NousResearch from '@/NousResearch';
import Nova from '@/Nova';
import Nvidia from '@/Nvidia';
import OpenAI from '@/OpenAI';
import OpenChat from '@/OpenChat';
import OpenRouter from '@/OpenRouter';
import PaLM from '@/PaLM';
import Perplexity from '@/Perplexity';
import Phind from '@/Phind';
import Qiniu from '@/Qiniu';
import Qwen from '@/Qwen';
import Relace from '@/Relace';
import Rwkv from '@/Rwkv';
import SenseNova from '@/SenseNova';
import Skywork from '@/Skywork';
import Sora from '@/Sora';
import Spark from '@/Spark';
import Stability from '@/Stability';
import Stepfun from '@/Stepfun';
import SubQ from '@/SubQ';
import Suno from '@/Suno';
import TII from '@/TII';
import type { IconType } from '@/types';
import TypeSafeAI from '@/TypeSafeAI';
import Udio from '@/Udio';
import UnionAlpha from '@/UnionAlpha';
import Upstage from '@/Upstage';
import V0 from '@/V0';
import VertexAI from '@/VertexAI';
import Voyage from '@/Voyage';
import Wenxin from '@/Wenxin';
import XiaomiMiMo from '@/XiaomiMiMo';
import Yi from '@/Yi';
import ZAI from '@/ZAI';

type ModelIconType = FC<IconType & any> & {
  Avatar: FC<Omit<IconAvatarProps, 'Icon'> & any>;
  Brand?: FC<IconType & any>;
  BrandColor?: FC<IconType & any>;
  Color?: FC<IconType & any>;
  Combine?: FC<Omit<IconCombineProps, 'Icon' | 'Text'> & any>;
  Text?: FC<IconType & any>;
};

// Define a type for our model mapping
export interface ModelMapping {
  Icon: ModelIconType;
  keywords: string[];
  props?: any;
}

// Create a mapping of model keywords to their respective Icon functions
export const modelMappings: ModelMapping[] = [
  { Icon: OpenAI, keywords: ['gpt-3'], props: { type: 'gpt3' } },
  { Icon: OpenAI, keywords: ['gpt-4'], props: { type: 'gpt4' } },
  { Icon: OpenAI, keywords: ['gpt-5'], props: { type: 'gpt5' } },
  { Icon: Sora, keywords: ['sora'] },
  { Icon: OpenAI, keywords: ['gpt-oss'], props: { type: 'oss' } },
  {
    Icon: OpenAI,
    keywords: ['o1-', '^o1', '/o1', 'o3-', '^o3', '/o3', 'o4-', '^o4', '/o4'],
    props: { type: 'o1' },
  },
  { Icon: Dalle, keywords: ['dalle', 'dall-e'] },
  // Doubao Speech ids (`seed-tts-2.0`, `seed-icl-2.0`) would otherwise match OpenAI's `tts-`.
  { Icon: Doubao, keywords: ['^seed-(tts|icl)-'] },
  {
    Icon: OpenAI,
    keywords: [
      'text-embedding-',
      'tts-',
      'whisper-',
      'codex',
      'davinci',
      'babbage',
      'omni-moderation',
      'text-moderation',
      'text-adb',
      'text-ada',
      'computer-use',
    ],
    props: { type: 'platform' },
  },
  {
    Icon: OpenAI,
    keywords: ['^gpt-', '/gpt-', 'openai'],
  },
  { Icon: GLMV, keywords: ['^glm-(.*)v', '/glm-(.*)v', '-glm-(.*)v'] },
  {
    Icon: ZAI,
    keywords: ['^glm-5', '/glm-5', '/glm5', '-glm-4', '^glm-4', '/glm-4', '/glm4', '-glm-5'],
  },
  { Icon: ChatGLM, keywords: ['^glm-', '/glm-', 'chatglm', '-glm-'] },
  { Icon: CodeGeeX, keywords: ['^codegeex', '/codegeex'] },
  { Icon: Claude, keywords: ['claude'] },
  { Icon: Anthropic, keywords: ['anthropic'] },
  { Icon: Aws, keywords: ['titan'] },
  { Icon: Fireworks, keywords: ['accounts/fireworks/models/fire'] },
  { Icon: InternLM, keywords: ['internlm', 'internvl'] },
  {
    Icon: NousResearch,
    keywords: ['deephermes', 'hermes', 'genstruct', 'minos'],
  },
  {
    Icon: Nvidia,
    keywords: ['nemotron', 'openreasoning', 'nemoretriever', 'neva-', 'nv-'],
  },
  { Icon: Meta, keywords: ['llama', '/l3'] },
  { Icon: LLaVA, keywords: ['llava'] },
  {
    Icon: NanoBanana,
    keywords: [
      'gemini-3.1-flash-image-preview',
      'gemini-3-pro-image-preview',
      'gemini-\\d+(?:\\.\\d+)?-(?:flash(?:-lite)?|pro)-image(?:-preview)?(?::|$)',
      'nanobanana',
      'nano-banana',
    ],
  },
  { Icon: Gemini, keywords: ['gemini'] },
  {
    Icon: DeepMind,
    keywords: ['^imagen-', '/imagen-', '^imagen\\d/', '/imagen\\d'],
  },
  { Icon: Gemma, keywords: ['gemma'] },
  { Icon: Moonshot, keywords: ['kimi', 'moonshot'] },
  { Icon: Qiniu, keywords: ['qiniu'] },
  {
    Icon: Qwen,
    keywords: ['qwen', 'qwq', 'qvq', 'wanx', 'wan\\d/', 'wan\\d\\.\\d-', 'tongyi', 'gte-rerank'],
  },
  { Icon: Minimax, keywords: ['minimax', 'abab', '^image-', '^speech-'] },
  {
    Icon: Mistral,
    keywords: [
      'mistral',
      'mixtral',
      'codestral',
      'mathstral',
      '/mn-',
      'pixtral',
      'ministral',
      'magistral',
      'devstral',
      'voxtral',
    ],
  },
  { Icon: Perplexity, keywords: ['pplx', 'sonar'] },
  { Icon: Yi, keywords: ['^yi-', '/yi-', '-yi-'] },
  { Icon: OpenRouter, keywords: ['^openrouter'] },
  { Icon: Relace, keywords: ['^relace-', '/relace-'] },
  {
    Icon: Arcee,
    keywords: [
      '^trinity-',
      '/trinity-',
      'afm-4.5b',
      'caller-large',
      'spotlight',
      'maestro-reasoning',
      'virtuoso-medium-v2',
      'virtuoso-large',
      'coder-large',
      'arcee-blitz',
    ],
  },
  { Icon: EssentialAI, keywords: ['^rnj-', '/rnj-'] },
  {
    Icon: DeepCogito,
    keywords: ['^deepcogito-', '/deepcogito-', '^cogito-', '/cogito-'],
  },
  { Icon: Morph, keywords: ['^morph-', '/morph-'] },
  { Icon: Ai2, keywords: ['^olmo-', '/olmo-'] },
  { Icon: Inception, keywords: ['^mercury', '/mercury'] },
  { Icon: OpenChat, keywords: ['^openchat'] },
  { Icon: Aya, keywords: ['aya'] },
  { Icon: Cohere, keywords: ['command'] },
  { Icon: Dbrx, keywords: ['dbrx'] },
  { Icon: Stepfun, keywords: ['step'] },
  { Icon: AiMass, keywords: ['taichu'] },
  { Icon: Ai360, keywords: ['360gpt', '360zhinao'] },
  { Icon: Baichuan, keywords: ['baichuan'] },
  { Icon: Rwkv, keywords: ['rwkv', '/eagle-'] },
  { Icon: Wenxin, keywords: ['ernie', 'irag'] },
  { Icon: Jina, keywords: ['^jina', '/jina'] },
  { Icon: Jimeng, keywords: ['^jimeng-', '/jimeng-', 'seedream', 'seededit', 'seedance-'] },
  { Icon: Doubao, keywords: ['^ep-', 'doubao-'] },
  { Icon: Kling, keywords: ['^kling', 'kling-', 'klingai'] },
  { Icon: Hunyuan, keywords: ['hunyuan', 'hy3', 'hy4'] },
  {
    Icon: FishAudio,
    keywords: ['^d_', '^g_', '^wd_', '^s2(\\.1)?-pro', '^drama-\\d', '^s1$', '^fish-audio/'],
  },
  { Icon: ElevenLabs, keywords: ['^eleven_'] },
  { Icon: ByteDance, keywords: ['skylark', 'seed-', 'bytedance'] },
  { Icon: BurnCloud, keywords: ['burncloud'] },
  {
    Icon: Stability,
    keywords: [
      'stable-diffusion',
      'stable-video',
      'stable-cascade',
      'sdxl',
      'stablelm',
      '^stable-',
      '^sd3',
      '^sd2',
      '^sd1',
    ],
  },
  { Icon: Flux, keywords: ['flux'] },
  { Icon: Suno, keywords: ['suno'] },
  {
    Icon: Microsoft,
    keywords: ['wizardlm', '/phi-', '^phi-', '-phi-', 'mai-', 'microsoft'],
  },
  { Icon: Adobe, keywords: ['firefly'] },
  { Icon: Ai21, keywords: ['jamba', '^j2-', 'ai21'] },
  { Icon: Upstage, keywords: ['^solar-', '/solar'] },
  { Icon: PaLM, keywords: ['palm'] },
  { Icon: SenseNova, keywords: ['SenseChat', 'SenseNova'] },
  { Icon: Grok, keywords: ['^grok-', '/grok-'] },
  { Icon: Ideogram, keywords: ['ideogram', '^v_1', '^v_2', '^v3$', '^upscale$', '^describe$'] },
  /** Muse (Meta) models; match before the broad iFlyTek Spark keyword. */
  { Icon: Muse, keywords: ['(^|/)muse-(spark|wonder|image|video)($|-)'] },
  {
    Icon: Spark,
    keywords: [
      'spark',
      'general$',
      'generalv3$',
      'generalv3.5$',
      '4.0ultra$',
      'pro-128k$',
      '^max-32k$',
      '^lite$',
      '^x1$',
    ],
  },
  { Icon: Udio, keywords: ['udio'] },
  { Icon: UnionAlpha, keywords: ['union-alpha', 'unionalpha', 'pareto'] },
  { Icon: DeepSeek, keywords: ['deepseek'] },
  { Icon: Voyage, keywords: ['voyage'] },
  { Icon: AssemblyAI, keywords: ['assemblyai'] },
  { Icon: Liquid, keywords: ['liquid', 'lfm'] },
  { Icon: Inflection, keywords: ['inflection-'] },
  { Icon: AionLabs, keywords: ['aion-'] },
  { Icon: AiHubMix, keywords: ['aihubmix'] },
  { Icon: V0, keywords: ['^v0-'] },
  { Icon: VertexAI, keywords: ['^veo-', '/veo-', '^veo3'] },
  { Icon: Google, keywords: ['google', 'learnlm', 'nano-banana'] },
  { Icon: CogView, keywords: ['cogview'] },
  { Icon: Kolors, keywords: ['kolors'] },
  { Icon: BaiduCloud, keywords: ['baidu', 'qianfan'] },
  { Icon: Phind, keywords: ['phind'] },
  { Icon: Dolphin, keywords: ['dolphin'] },
  { Icon: IBM, keywords: ['ibm', 'granite'] },
  { Icon: Skywork, keywords: ['skywork'] },
  { Icon: BilibiliIndex, keywords: ['bilibili-index', 'index-tts'] },
  { Icon: Bilibili, keywords: ['bilibili'] },
  { Icon: LG, keywords: ['kmmlu', 'exaone', 'lgai'] },
  { Icon: TII, keywords: ['falcon'] },
  { Icon: Menlo, keywords: ['menlo', 'lucy', 'jan-nano'] },
  { Icon: LongCat, keywords: ['longcat'] },
  { Icon: Kwaipilot, keywords: ['kat-'] },
  { Icon: Nova, keywords: ['^nova-', '/nova-'] },
  { Icon: XiaomiMiMo, keywords: ['^mimo-', '/mimo-'] },
  { Icon: BAAI, keywords: ['^baai', '^bge-', '/bge-', 'touchd', 'robobrain'] },
  { Icon: Ace, keywords: ['ace-step'] },
  { Icon: Cursor, keywords: ['^composer', '/composer', '-composer'] },
  { Icon: SubQ, keywords: ['subq-', 'subquadratic'] },
  { Icon: TypeSafeAI, keywords: ['(^|/)jev($|-)', 'typesafe'] },
];
