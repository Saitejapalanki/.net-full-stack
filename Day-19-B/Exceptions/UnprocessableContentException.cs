namespace HttpResponseHandler.Exceptions;
public class UnprocessableContentException : ClientErrorException
{
    public UnprocessableContentException(string url) : base(422, "Unprocessable Content", url, "One or more field values are invalid.") { }
}
