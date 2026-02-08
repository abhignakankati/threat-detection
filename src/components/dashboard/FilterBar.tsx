import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";

interface FilterBarProps {
    onSearch: (query: string) => void;
    onFilterChange: (filter: string) => void;
}

export default function FilterBar({ onSearch, onFilterChange }: FilterBarProps) {
    return (
        <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search threats by ID, technique, or IP..."
                    className="pl-8 bg-card/50 border-muted"
                    onChange={(e) => onSearch(e.target.value)}
                />
            </div>
            <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => onFilterChange('all')} className="bg-card/50">
                    All
                </Button>
                <Button variant="outline" size="sm" onClick={() => onFilterChange('critical')} className="border-red-500/50 text-red-500 hover:bg-red-950/30">
                    Critical
                </Button>
                <Button variant="outline" size="sm" onClick={() => onFilterChange('high')} className="border-orange-500/50 text-orange-500 hover:bg-orange-950/30">
                    High
                </Button>
                <Button variant="outline" size="sm" onClick={() => onFilterChange('active')} className="border-blue-500/50 text-blue-500 hover:bg-blue-950/30">
                    Active
                </Button>
                <Button variant="ghost" size="icon">
                    <Filter className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
