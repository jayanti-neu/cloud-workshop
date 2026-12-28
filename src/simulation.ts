// Small deterministic teaching models. These never issue real network requests.
export type Device = 'laptop' | 'phone';
export type Target = 'localhost:3000' | '192.168.1.10:3000';
export type NetworkResult = 'local-success' | 'phone-no-listener' | 'lan-no-listener';

export function traceRequest(device:Device,target:Target):NetworkResult {
  if(target==='localhost:3000') return device==='laptop'?'local-success':'phone-no-listener';
  // TinyShop binds to 127.0.0.1 only in these two lessons. Even a request
  // arriving at the laptop's LAN IP cannot select that loopback listener.
  return 'lan-no-listener';
}

export function requestExplanation(result:NetworkResult):string {
  switch(result){
    case 'local-success': return 'The laptop reaches its own TinyShop listener. TinyShop sends the page back without using Wi-Fi.';
    case 'phone-no-listener': return 'The phone tries its own loopback address. There is no TinyShop listener there, so the connection fails.';
    case 'lan-no-listener': return 'The message targets the laptop, but TinyShop listens only on 127.0.0.1. A correct network address alone does not make it reachable.';
  }
}
