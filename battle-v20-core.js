/* V0.20 single-player battle balancing. Not original server RNG. */
function v20EnemyHit(b,heroDamage,raw=heroDamage){
 if(!Number.isFinite(raw)||raw<=0||state.cheats.godMode)return {hero:0,pet:0,message:''};
 const pet=state.pet;
 // No new damage targeting in mandatory tutorial battles.
 if(!['duel','petTutorial'].includes(b.kind)&&state.petActive&&pet&&pet.hp>0&&Math.random()<0.30){
  ensurePet(pet);
  const armor=Math.floor(v16Apt(pet,'stamina')/45)+Math.floor((pet.points?.stamina||0)/5)+(pet.skillData.some(s=>s.name==='硬甲壳')?2:0);
  let amount=Math.max(1,Math.round(raw-armor));
  if(b.petOrder==='defend')amount=Math.max(1,Math.ceil(amount*.35));
  const actual=Math.min(pet.hp,amount);pet.hp-=actual;b.v20PetHit=actual;b.v20PetHitAt=performance.now()+150;
  return {hero:0,pet:actual,message:`，${pet.name}受到 ${actual} 点伤害。${pet.hp===0?'宠物已倒下。':''}`};
 }
 return {hero:b.defending?Math.ceil(heroDamage*.35):heroDamage,pet:0,message:''};
}
