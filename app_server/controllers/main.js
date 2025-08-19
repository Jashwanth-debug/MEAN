/*GET homepage*/
const index=(req,res)=>{
	res.render('index',{title:'Express'});
};
module.export={
index
};