import type {Scenario} from './model.ts';
export type Playback = {scenario:Scenario;index:number;playing:boolean;epoch:number};
export type Action = {type:'select';scenario:Scenario}|{type:'play'|'pause'|'next'|'back'|'replay'|'reset'}|{type:'tick';epoch:number};
export const initialPlayback=():Playback=>({scenario:'normal',index:0,playing:false,epoch:0});
export function playbackReducer(state:Playback,action:Action,lengths:Record<Scenario,number>):Playback{
  const last=lengths[state.scenario]-1;
  const cancel=()=>({...state,playing:false,epoch:state.epoch+1});
  switch(action.type){
    case 'select':return {...cancel(),scenario:action.scenario,index:0};
    case 'play':return {...state,index:state.index===last?0:state.index,playing:true,epoch:state.epoch+1};
    case 'pause':return cancel();
    case 'next':return {...cancel(),index:Math.min(last,state.index+1)};
    case 'back':return {...cancel(),index:Math.max(0,state.index-1)};
    case 'replay':return {...state,index:0,playing:true,epoch:state.epoch+1};
    case 'reset':return {...cancel(),index:0};
    case 'tick':{
      if(!state.playing||action.epoch!==state.epoch)return state;
      const index=Math.min(last,state.index+1);
      return {...state,index,playing:index<last};
    }
  }
}
