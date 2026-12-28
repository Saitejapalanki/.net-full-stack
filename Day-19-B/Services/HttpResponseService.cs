using HttpResponseHandler.Exceptions;
using HttpResponseHandler.Models;
using NotImplementedException = HttpResponseHandler.Exceptions.NotImplementedException;
namespace HttpResponseHandler.Services;

public class HttpResponseService
{
    private static int total, success, redirection, client, server;
    private const int RateLimit = 5;
    private const string Cached = "Cached profile data";
    public List<string> History { get; } = new();

    public static (int Total, int Success, int Redirection, int ClientErrors, int ServerErrors) GetResponseStatistics()
        => (total, success, redirection, client, server);

    public ApiResponse ProcessRequest(string url, int code)
    {
        total++;
        try
        {
            ApiResponse response = code switch
            {
                400 or 422 => ValidateRequest(url, code),
                401 => AuthenticateUser(url, null),
                403 => AuthorizeUser(url, "User"),
                404 => FindResource(url, 999),
                409 => Register(url, "user@example.com"),
                429 => CheckRate(url, RateLimit + 1),
                _ => HandleResponse(code, url)
            };
            if (code == 304) redirection++; else success++;
            History.Add($"{response.Timestamp:T} {url} {code} {response.StatusName}");
            return response;
        }
        catch (HttpResponseException e)
        {
            if (e is RedirectionException) redirection++;
            else if (e is ClientErrorException) client++;
            else server++;
            History.Add($"{e.Timestamp:T} {url} {e.StatusCode} {e.StatusName}");
            throw; // keeps the original stack trace
        }
    }

    public ApiResponse ValidateRequest(string url, int code) => HandleResponse(code, url);
    public ApiResponse AuthenticateUser(string url, string? token) => HandleResponse(string.IsNullOrEmpty(token) ? 401 : 200, url);
    public ApiResponse AuthorizeUser(string url, string role) => HandleResponse(role == "Admin" ? 200 : 403, url);
    public ApiResponse FindResource(string url, int id) => HandleResponse(id == 1 ? 200 : 404, url);
    private ApiResponse Register(string url, string email) => HandleResponse(email == "user@example.com" ? 409 : 201, url);
    private ApiResponse CheckRate(string url, int requests) => HandleResponse(requests > RateLimit ? 429 : 200, url);

    public ApiResponse HandleResponse(int statusCode, string url = "/api/test")
    {
        const string next = "/api/v2/profile";
        switch (statusCode)
        {
            case 200: return Ok(200, "OK", "Request processed successfully.", "Profile data");
            case 201: return Ok(201, "Created", "Resource created.", new { Id = 1 });
            case 202: return Ok(202, "Accepted", "Request accepted for processing.", "Job queued");
            case 204: return Ok(204, "No Content", "No content to return.", null);
            case 304: return Ok(304, "Not Modified", "Resource unchanged; cache reused.", Cached);
            case 301: throw new MovedPermanentlyException(url, next);
            case 302: throw new FoundRedirectException(url, next);
            case 303: throw new SeeOtherException(url, next);
            case 307: throw new TemporaryRedirectException(url, next);
            case 308: throw new PermanentRedirectException(url, next);
            case 400: throw new BadRequestException(url);
            case 401: throw new UnauthorizedException(url);
            case 403: throw new ForbiddenException(url);
            case 404: throw new NotFoundException(url);
            case 405: throw new MethodNotAllowedException(url);
            case 408: throw new RequestTimeoutException(url);
            case 409: throw new ConflictException(url);
            case 422: throw new UnprocessableContentException(url);
            case 429: throw new TooManyRequestsException(url);
            case 500: throw new InternalServerErrorException(url);
            case 501: throw new NotImplementedException(url);
            case 502: throw new BadGatewayException(url);
            case 503: throw new ServiceUnavailableException(url);
            case 504: throw new GatewayTimeoutException(url);
            default: throw new ArgumentOutOfRangeException(nameof(statusCode), "Unsupported status code.");
        }
    }

    private static ApiResponse Ok(int code, string name, string message, object? data) => new(code, name, message, data, DateTime.Now);

    public string RedirectRequest(string method, RedirectionException e)
    {
        string newMethod = e.StatusCode is 307 or 308 ? method : "GET";
        string kind = e.StatusCode is 301 or 308 ? "Permanent" : "Temporary";
        return $"{kind} redirect: {method} {e.RequestUrl} -> {newMethod} {e.RedirectUrl}";
    }

    public void DisplayResponse(HttpResponseException e, string title)
    {
        Console.WriteLine($"\n===== {title} =====\nRequest URL : {e.RequestUrl}\nStatus Code : {e.StatusCode}\n" +
            $"Status Name : {e.StatusName}\nException   : {e.GetType().Name}\nMessage     : {e.Message}");
        if (e is RedirectionException r)
        {
            Console.WriteLine($"Redirect URL: {r.RedirectUrl}");
            // 301/302 clients commonly change POST to GET
            Console.WriteLine(RedirectRequest("POST", r));
        }
    }
}
