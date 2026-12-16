using LifeLedger.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace LifeLedger.Controllers;

/// <summary>
/// Life Ledger is a personal app: there is no public website. The home address sends you to sign in,
/// and nothing is offered to search engines.
/// </summary>
public class HomeController : Controller
{
    private readonly SiteSettings _site;
    public HomeController(IOptions<SiteSettings> site) { _site = site.Value; }

    [HttpGet("/")] public IActionResult Index() => View();

    [HttpGet("/robots.txt")]
    public IActionResult Robots() => Content("User-agent: *\nDisallow: /\n", "text/plain");

    [HttpGet("/error/{code:int?}")]
    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error(int? code)
    {
        Response.StatusCode = code ?? 500;
        return View(code ?? 500);
    }
}
