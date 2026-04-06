using System.Data;

namespace CalcusX.API.Services
{
    public class CalculateService : ICalculatorService
    {
        public double Evaluate(string expression)
        {
            var result = new DataTable().Compute(expression, null);
            return Convert.ToDouble(result);
        }
    }
}
