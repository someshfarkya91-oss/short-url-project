const shortId = require("short-id");
const Url = require("../models/url");

async function handleGenerateNewShortUrl(req, res) {
  const body = req.body;
  if (!body.url) return res.status(400).json({ error: "url is required" });

  const generatedId = shortId.generate();

  const created = await Url.create({
    shortId: generatedId,
    redirect: body.url,
    visitHistory: [],
    createdBy:req.user._id,
  });
 const allUrls = await Url.find({ createdBy: req.user._id });
    
    return res.render("home", {
        urls: allUrls,
    });
}

async function handleGetAnalytics(req,res){
    const shortId=req.params.shortId;
    const result=await Url.findOne({shortId});
    return res.json({
        totalClicks:result.visitHistory.length,
        analytics:result.visitHistory,
    });
}
module.exports = {
  handleGenerateNewShortUrl,
  handleGetAnalytics,
};