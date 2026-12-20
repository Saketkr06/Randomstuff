(function(){var p=location.pathname.split('/').pop()||'index.html';
var L=[['index.html','Home'],['syllabus.html','Syllabus'],['index.html#papers','Past papers'],['paper1.html','Paper 1'],['paper2.html','Paper 2'],['gate-paper1.html','GATE solved 1'],['gate-paper2.html','GATE solved 2'],['plan.html','4 month plan'],['checklist.html','Checklist'],['quiz.html','Quiz'],['gk.html','GK'],['hindi.html','Hindi']];
var d=document.createElement('div');d.className='site';d.innerHTML='<b>BPSC Agri 2026</b>'+L.map(function(x){return '<a href="'+x[0]+'"'+(x[0]==p?' class="cur"':'')+'>'+x[1]+'</a>'}).join('');
document.body.insertBefore(d,document.body.firstChild)})();
