using CalcusX.API.Models;
using CalcusX.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace CalcusX.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CalculatorController : ControllerBase
    {
        private readonly ICalculatorService _servive;

        public CalculatorController(ICalculatorService service) { _servive = service; }

        [HttpPost("calculate")]
        public IActionResult Calculate([FromBody] CalculationRequest request)
        {
            try
            {
                var result = _servive.Evaluate(request.Expression);
                return Ok(new { result });
            }
            catch (Exception)
            {
                return BadRequest("Invalid expression.");
            }
        }
    }
}
