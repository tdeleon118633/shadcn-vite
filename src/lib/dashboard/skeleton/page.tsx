
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const getData = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return '123456789'.split('');
};

export default function Page() {
  const [data, setData] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const result = await getData();
      setData(result);
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-2">
        {[1, 2, 3].map((item) => (
          <Card key={item}>
            <CardHeader className="flex flex-row items-center gap-4">
              <Skeleton className="rounded-full w-10 h-10" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-62.5" />
                <Skeleton className="h-4 w-50" />
              </div>
            </CardHeader>
            <CardFooter>
              <Skeleton className="h-10 w-25" />
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-2">
      {
        data.map((item) => (
          <Card key={item}>
            <CardHeader className="flex flex-row items-center gap-4">
              <img 
                src='https://github.com/shadcn.png' 
                alt='Shadcn' 
                width={48} 
                height={48} 
                className="rounded-full mr-2 w-10 h-10"
              />
              <div>
                <CardTitle className="text-2xl">Skeleton Page {item}</CardTitle>
                <CardDescription>Demo de loading con Skeleton</CardDescription>
              </div>
            </CardHeader>
            <CardFooter>
              <Button>Click Me</Button>
            </CardFooter>
          </Card>
        ))
      }
    </div>
  )
}