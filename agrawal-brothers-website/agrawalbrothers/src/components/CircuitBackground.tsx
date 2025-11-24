export default function CircuitBackground() {
  return (
    <div className="absolute inset-0 opacity-20 pointer-events-none">
      <div 
        className="w-full h-full bg-repeat"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cpath d='M0 50 H40 M60 50 H100 M50 0 V40 M50 60 V100' stroke='%2300D4FF' stroke-width='1.5' opacity='0.6'/%3E%3Ccircle cx='50' cy='50' r='4' fill='%2300D4FF' opacity='0.8'/%3E%3C/svg%3E")`,
          backgroundSize: "100px 100px"
        }}
      />
    </div>
  );
}