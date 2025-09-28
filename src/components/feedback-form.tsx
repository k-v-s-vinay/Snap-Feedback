import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { StarRating } from "@/components/ui/star-rating";
import { useToast } from "@/hooks/use-toast";
import { MessageSquare, Send, CheckCircle } from "lucide-react";

interface FeedbackFormData {
  rating: number;
  comment: string;
  anonymous: boolean;
}

export function FeedbackForm() {
  const [formData, setFormData] = useState<FeedbackFormData>({
    rating: 0,
    comment: "",
    anonymous: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.rating === 0) {
      toast({
        title: "Rating Required",
        description: "Please provide a rating before submitting.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: "Thank you for your feedback!",
      description: "Your feedback has been submitted successfully.",
    });

    // Reset form after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ rating: 0, comment: "", anonymous: false });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="p-8 text-center">
          <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
          <p className="text-muted-foreground">
            Your feedback has been submitted successfully.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-card hover:shadow-hover transition-all duration-200">
      <CardHeader className="text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent mx-auto flex items-center justify-center">
          <MessageSquare className="w-6 h-6 text-white" />
        </div>
        <CardTitle className="text-2xl">Share Your Feedback</CardTitle>
        <CardDescription>
          Help us improve by sharing your experience
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium">
              How would you rate your experience? *
            </label>
            <div className="flex justify-center">
              <StarRating
                rating={formData.rating}
                onRatingChange={(rating) => 
                  setFormData(prev => ({ ...prev, rating }))
                }
                size="lg"
              />
            </div>
            {formData.rating > 0 && (
              <p className="text-center text-sm text-muted-foreground">
                {formData.rating === 1 && "Poor"}
                {formData.rating === 2 && "Fair"}
                {formData.rating === 3 && "Good"}
                {formData.rating === 4 && "Very Good"}
                {formData.rating === 5 && "Excellent"}
              </p>
            )}
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium">
              Additional Comments (Optional)
            </label>
            <Textarea
              placeholder="Tell us more about your experience..."
              value={formData.comment}
              onChange={(e) => 
                setFormData(prev => ({ ...prev, comment: e.target.value }))
              }
              className="min-h-[100px] resize-none"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="anonymous"
              checked={formData.anonymous}
              onCheckedChange={(checked) =>
                setFormData(prev => ({ ...prev, anonymous: checked as boolean }))
              }
            />
            <label
              htmlFor="anonymous"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Submit anonymously
            </label>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent/90 text-white font-medium"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                Submitting...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4" />
                Submit Feedback
              </div>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}