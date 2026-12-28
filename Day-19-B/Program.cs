using HttpResponseHandler.Exceptions;
using HttpResponseHandler.Services;

var service = new HttpResponseService();
int[][] groups =
{
    new[] { 200, 201, 202, 204 }, new[] { 301, 302, 303, 304, 307, 308 },
    new[] { 400, 401, 403, 404, 405, 408, 409, 422, 429 }, new[] { 500, 501, 502, 503, 504 }
};

if (args.Contains("test"))
{
    foreach (int code in groups.SelectMany(g => g)) Send(code);
    return;
}

while (true)
{
    Console.WriteLine("\n===== HTTP RESPONSE HANDLING SYSTEM =====\n1. Simulate Successful Response\n2. Simulate Redirection Response\n" +
        "3. Simulate Client-Side Error\n4. Simulate Server-Side Error\n5. Enter Custom HTTP Status Code\n" +
        "6. Display Request History\n7. Display Response Statistics\n8. Exit");
    Console.Write("Enter your choice: ");
    string? choice = Console.ReadLine();
    if (choice is null or "8") break;
    switch (choice)
    {
        case "1": case "2": case "3": case "4":
            int[] allowed = groups[int.Parse(choice) - 1];
            Console.WriteLine("Available: " + string.Join(", ", allowed));
            int picked = ReadCode();
            if (allowed.Contains(picked)) Send(picked);
            else Console.WriteLine("Code is not in this category.");
            break;
        case "5": Send(ReadCode()); break;
        case "6": service.History.ForEach(Console.WriteLine); break;
        case "7":
            var s = HttpResponseService.GetResponseStatistics();
            Console.WriteLine($"Total Requests       : {s.Total}\nSuccessful Responses : {s.Success}\nRedirection Responses: {s.Redirection}\n" +
                $"Client-Side Errors   : {s.ClientErrors}\nServer-Side Errors   : {s.ServerErrors}");
            break;
        default: Console.WriteLine("Invalid choice."); break;
    }
}

int ReadCode()
{
    while (true)
    {
        Console.Write("Status code: ");
        string? input = Console.ReadLine();
        if (input is null) Environment.Exit(0);
        if (int.TryParse(input, out int code)) return code;
        Console.WriteLine("Enter a valid number.");
    }
}

void Send(int code)
{
    string url = code is >= 300 and < 400 ? "/api/v1/profile" : "/api/profile";
    try
    {
        var response = service.ProcessRequest(url, code);
        Console.WriteLine($"\nRequest URL : {url}\n{response}");
    }
    catch (UnauthorizedException e) when (e.StatusCode == 401) { service.DisplayResponse(e, "AUTHENTICATION ERROR"); }
    catch (TooManyRequestsException e) when (e.StatusCode == 429) { service.DisplayResponse(e, "RATE LIMIT ERROR"); }
    catch (ServiceUnavailableException e) when (e.StatusCode == 503) { service.DisplayResponse(e, "TEMPORARY SERVER FAILURE"); }
    catch (GatewayTimeoutException e) when (e.StatusCode == 504) { service.DisplayResponse(e, "GATEWAY TIMEOUT"); }
    catch (RedirectionException e) { service.DisplayResponse(e, "REDIRECTION RESPONSE"); }
    catch (ClientErrorException e) { service.DisplayResponse(e, "CLIENT-SIDE ERROR"); }
    catch (ServerErrorException e) { service.DisplayResponse(e, "SERVER-SIDE ERROR"); }
    catch (HttpResponseException e) { service.DisplayResponse(e, "HTTP ERROR"); }
    catch (Exception e) { Console.WriteLine(e.Message); }
    finally
    {
        Console.WriteLine($"Request execution completed.\nTimestamp: {DateTime.Now}\nProcessed requests: {HttpResponseService.GetResponseStatistics().Total}");
    }
}
