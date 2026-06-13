
function simulate(type){
let output='', ai='', score=0;

if(type==='phishing'){
output='Fake email campaign targets users.';
ai='AI detected weak email awareness and credential exposure risk.';
score=72;
}
if(type==='ddos'){
output='Massive traffic flood overwhelms server.';
ai='AI detected missing rate limiting and traffic filtering.';
score=88;
}
if(type==='malware'){
output='Malicious file infects endpoint.';
ai='AI detected outdated antivirus and weak endpoint protection.';
score=81;
}

document.getElementById('output').innerText=output;
document.getElementById('ai').innerText=ai;
document.getElementById('score').innerText=score+'/100';
}
