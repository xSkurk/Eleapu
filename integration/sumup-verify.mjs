// Server-only, read-only SumUp transaction matching. Not deployed.
// Caller must authenticate, take amount from immutable invoice, check refunds,
// and enforce unique transaction IDs in a database transaction before settlement.
export function createTransactionVerifier({apiKey,merchantCode,fetchImpl=globalThis.fetch}={}) {
 if(typeof apiKey!=='string'||!apiKey.trim()||typeof merchantCode!=='string'||!merchantCode.trim()||typeof fetchImpl!=='function')throw Error('Missing server credentials');
 return async function verify({transactionCode,expectedCents,notBefore}={}) {
  if(typeof transactionCode!=='string'||!transactionCode.trim()||transactionCode.length>200||!Number.isSafeInteger(expectedCents)||expectedCents<=0)throw Error('Invalid invoice or transaction');
  const earliest=Date.parse(notBefore);if(!Number.isFinite(earliest))throw Error('Missing invoice time');
  const url='https://api.sumup.com/v2.1/merchants/'+encodeURIComponent(merchantCode)+'/transactions?transaction_code='+encodeURIComponent(transactionCode.trim());
  const r=await fetchImpl(url,{headers:{Authorization:'Bearer '+apiKey,Accept:'application/json'},redirect:'error',signal:AbortSignal.timeout(15000)});
  if(r.status===404)return {state:'not_found'};
  if(!r.ok)throw Error('SumUp HTTP '+r.status);
  const t=await r.json();
  if(t.merchant_code!==merchantCode||t.transaction_code!==transactionCode.trim()||typeof t.id!=='string'||!t.id||t.currency!=='EUR'||typeof t.amount!=='number'||Math.abs(t.amount*100-expectedCents)>0.000001||!Number.isFinite(Date.parse(t.timestamp))||Date.parse(t.timestamp)<earliest||Date.parse(t.timestamp)>Date.now()+60000)return {state:'review'};
  if(t.status!=='SUCCESSFUL')return {state:'not_verified',status:t.status};
  if((t.refunded_amount!=null&&Number(t.refunded_amount)!==0)||(t.tip_amount!=null&&Number(t.tip_amount)!==0))return {state:'review'};
  return {state:'matched',transactionId:t.id,transactionCode:t.transaction_code,amountCents:expectedCents,timestamp:t.timestamp};
 };
}
