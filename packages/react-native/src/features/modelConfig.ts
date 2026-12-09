import type { FC } from 'react';

import Ace from '../icons/Ace';
import Adobe from '../icons/Adobe';
import Ai2 from '../icons/Ai2';
import Ai21 from '../icons/Ai21';
import Ai360 from '../icons/Ai360';
import AiHubMix from '../icons/AiHubMix';
import AiMass from '../icons/AiMass';
import AionLabs from '../icons/AionLabs';
import Anthropic from '../icons/Anthropic';
import Arcee from '../icons/Arcee';
import AssemblyAI from '../icons/AssemblyAI';
import Aws from '../icons/Aws';
import Aya from '../icons/Aya';
import BAAI from '../icons/BAAI';
import Baichuan from '../icons/Baichuan';
import BaiduCloud from '../icons/BaiduCloud';
import Bilibili from '../icons/Bilibili';
import BilibiliIndex from '../icons/BilibiliIndex';
import BurnCloud from '../icons/BurnCloud';
import ByteDance from '../icons/ByteDance';
import ChatGLM from '../icons/ChatGLM';
import Claude from '../icons/Claude';
import CodeGeeX from '../icons/CodeGeeX';
import CogView from '../icons/CogView';
import Cohere from '../icons/Cohere';
import Cursor from '../icons/Cursor';
import Dalle from '../icons/Dalle';
import Dbrx from '../icons/Dbrx';
import DeepCogito from '../icons/DeepCogito';
import DeepMind from '../icons/DeepMind';
import DeepSeek from '../icons/DeepSeek';
import Dolphin from '../icons/Dolphin';
import Doubao from '../icons/Doubao';
import ElevenLabs from '../icons/ElevenLabs';
import EssentialAI from '../icons/EssentialAI';
import Fireworks from '../icons/Fireworks';
import FishAudio from '../icons/FishAudio';
import Flux from '../icons/Flux';
import Gemini from '../icons/Gemini';
import Gemma from '../icons/Gemma';
import GLMV from '../icons/GLMV';
import Google from '../icons/Google';
import Grok from '../icons/Grok';
import Hunyuan from '../icons/Hunyuan';
import IBM from '../icons/IBM';
import Ideogram from '../icons/Ideogram';
import Inception from '../icons/Inception';
import Inflection from '../icons/Inflection';
import InternLM from '../icons/InternLM';
import Jimeng from '../icons/Jimeng';
import Jina from '../icons/Jina';
import Kling from '../icons/Kling';
import Kolors from '../icons/Kolors';
import Kwaipilot from '../icons/Kwaipilot';
import LG from '../icons/LG';
import Liquid from '../icons/Liquid';
import LLaVA from '../icons/LLaVA';
import LongCat from '../icons/LongCat';
import Menlo from '../icons/Menlo';
import Meta from '../icons/Meta';
import Microsoft from '../icons/Microsoft';
import Minimax from '../icons/Minimax';
import Mistral from '../icons/Mistral';
import Moonshot from '../icons/Moonshot';
import Morph from '../icons/Morph';
import Muse from '../icons/Muse';
import NanoBanana from '../icons/NanoBanana';
import NousResearch from '../icons/NousResearch';
import Nova from '../icons/Nova';
import Nvidia from '../icons/Nvidia';
import OpenAI from '../icons/OpenAI';
import OpenChat from '../icons/OpenChat';
import OpenRouter from '../icons/OpenRouter';
import PaLM from '../icons/PaLM';
import Perplexity from '../icons/Perplexity';
import Phind from '../icons/Phind';
import Qiniu from '../icons/Qiniu';
import Qwen from '../icons/Qwen';
import Relace from '../icons/Relace';
import Rwkv from '../icons/Rwkv';
import SenseNova from '../icons/SenseNova';
import Skywork from '../icons/Skywork';
import Sora from '../icons/Sora';
import Spark from '../icons/Spark';
import Stability from '../icons/Stability';
import Stepfun from '../icons/Stepfun';
import SubQ from '../icons/SubQ';
import Suno from '../icons/Suno';
import TII from '../icons/TII';
import TypeSafeAI from '../icons/TypeSafeAI';
import Udio from '../icons/Udio';
import UnionAlpha from '../icons/UnionAlpha';
import Upstage from '../icons/Upstage';
import V0 from '../icons/V0';
import VertexAI from '../icons/VertexAI';
import Voyage from '../icons/Voyage';
import Wenxin from '../icons/Wenxin';
import XiaomiMiMo from '../icons/XiaomiMiMo';
import Yi from '../icons/Yi';
import ZAI from '../icons/ZAI';
import type { RNIconAvatarProps, RNIconCombineProps, RNIconProps } from './types';

type RNModelIconType = FC<RNIconProps & any> & {
  Avatar: FC<Omit<RNIconAvatarProps, 'Icon'> & any>;
  Brand?: FC<RNIconProps & any>;
  BrandColor?: FC<RNIconProps & any>;
  Color?: FC<RNIconProps & any>;
  Combine?: FC<Omit<RNIconCombineProps, 'Icon' | 'Text'> & any>;
  Text?: FC<RNIconProps & any>;
};

// Define a type for our model mapping
export interface RNModelMapping {
  Icon: RNModelIconType;
  keywords: string[];
  props?: any;
}

// Create a mapping of model keywords to their respective Icon functions
export const rnModelMappings: RNModelMapping[] = [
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
