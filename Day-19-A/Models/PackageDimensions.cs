using CourierManagement.Interfaces;
namespace CourierManagement.Models;
public struct PackageDimensions : IMeasurable
{
    public double Length { get; set; }
    public double Width { get; set; }
    public double Height { get; set; }
    public PackageDimensions(double length, double width, double height) => (Length, Width, Height) = (length, width, height);
    public double CalculateVolume() => Length * Width * Height;
    public double CalculateVolumetricWeight() => CalculateVolume() / 5000;
    public void DisplayDimensions() => Console.WriteLine(
        $"Length: {Length} cm, Width: {Width} cm, Height: {Height} cm\nVolume: {CalculateVolume()} cm³, Volumetric Weight: {CalculateVolumetricWeight()} kg");
}
