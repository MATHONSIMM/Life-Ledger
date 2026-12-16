using Microsoft.AspNetCore.Mvc;

namespace LifeLedger.Controllers;

/// <summary>
/// Life Ledger. One shell page (/portal/) runs the whole app in the browser (wwwroot/js/ops-app.js)
/// against the Google Apps Script backend, so it also works on GitHub Pages. Security is enforced by the backend:
/// every call needs a valid session token, the right permission and, for ministry leaders, the right ministry.
/// </summary>
public class PortalController : Controller
{
    [HttpGet("/portal")] public IActionResult Index() => View("App");
    [HttpGet("/portal/login")] public IActionResult Login() => View();
}
